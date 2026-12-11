#!/usr/bin/env node
// Connects this folder to a Respec web account, for /respec login and /respec logout.
//
// login: asks the app for a one-time code (OAuth device flow, RFC 8628), prints the link and
// the code, opens the browser, and waits until the learner connects or cancels on that page.
// The session token it gets is saved as RESPEC_TOKEN in learner/.env, which git ignores, with the
// app that issued it as RESPEC_TOKEN_APP: the scripts never send the token to any other address.
// It lets the app accept uploads from /respec sync and nothing else on this computer.
// Login and logout both clear the sync agreement, so a new account or app gets a fresh preview.
// logout: signs that token out on the app and removes it from learner/.env.
//
// Usage:
//   node scripts/login.mjs [--no-open]     connect (waits up to the code's lifetime)
//   node scripts/login.mjs --logout        disconnect
//
// App address: RESPEC_APP_URL from the environment or learner/.env (default below).
// Exit code 0 on success, 1 otherwise; messages are in English for the agent to relay.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { envVar, fileVars, setEnvVars } from "./lib/env.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const learnerDir = process.env.RESPEC_LEARNER_DIR ? resolve(process.env.RESPEC_LEARNER_DIR) : join(root, "learner");
const envFile = join(learnerDir, ".env");
const CLIENT_ID = "respec-agent";
const args = process.argv.slice(2);

const app = (envVar(envFile, "RESPEC_APP_URL") || "https://app.getrespec.dev").replace(/\/+$/, "");
const api = (path, { token, body } = {}) =>
  fetch(`${app}/api/auth${path}`, {
    method: body ? "POST" : "GET",
    // Origin: Better Auth's CSRF check refuses a cookie-backed POST (the bearer token) without one.
    headers: { "content-type": "application/json", origin: app, ...(token && { authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });

function fail(message) {
  console.error(message);
  process.exit(1);
}

/** Saves this folder's connection (or forgets it with nulls) in one write; always resets the sync agreement. */
const connect = (token, issuer) => setEnvVars(envFile, { RESPEC_TOKEN: token, RESPEC_TOKEN_APP: issuer, RESPEC_SYNC_CONSENT: null });

const sameOrigin = (url) => {
  try {
    return new URL(url).origin === new URL(app).origin;
  } catch {
    return false;
  }
};

async function login() {
  // Checked first, so the app never issues a session that can't be saved.
  if (!existsSync(learnerDir)) fail("There is no learner folder yet. Type /respec start first.");
  let res;
  try {
    res = await api("/device/code", { body: { client_id: CLIENT_ID } });
  } catch {
    fail(`Can't reach ${app}. Check RESPEC_APP_URL and your connection.`);
  }
  if (!res.ok) fail(`${app} refused the login request (HTTP ${res.status}).`);
  const code = await res.json();
  // The learner checks the code on this page, so it must be the configured app's own page.
  if (!sameOrigin(code.verification_uri_complete)) fail(`${app} sent a login link to another site; nothing was opened or saved.`);
  const shown = code.user_code.replace(/^(.{4})(?=.)/, "$1-");
  console.log(`Open ${code.verification_uri_complete}`);
  console.log(`and check that the page shows the code ${shown}. Waiting for you to connect...`);
  if (!args.includes("--no-open")) {
    const cmd = process.platform === "darwin" ? "open" : process.platform === "win32" ? "cmd" : "xdg-open";
    const cmdArgs = process.platform === "win32" ? ["/c", "start", "", code.verification_uri_complete] : [code.verification_uri_complete];
    try {
      spawn(cmd, cmdArgs, { stdio: "ignore", detached: true }).unref();
    } catch {}
  }

  let wait = code.interval ?? 5;
  const deadline = Date.now() + (code.expires_in ?? 1800) * 1000;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, Math.min(wait * 1000, deadline - Date.now())));
    if (Date.now() >= deadline) break; // never poll with an expired code
    let r, body;
    try {
      r = await api("/device/token", {
        body: { grant_type: "urn:ietf:params:oauth:grant-type:device_code", device_code: code.device_code, client_id: CLIENT_ID },
      });
      body = await r.json();
    } catch {
      continue; // a dropped request while waiting is not fatal; the next poll retries
    }
    if (r.ok && body.access_token) {
      // One opaque token: anything else (a line break, quotes) would rewrite other lines of learner/.env.
      if (typeof body.access_token !== "string" || !/^[\w.~+/=-]+$/.test(body.access_token))
        fail(`${app} returned a token in an unexpected format; nothing was saved.`);
      connect(body.access_token, app);
      const me = await api("/get-session", { token: body.access_token })
        .then((s) => s.json())
        .catch(() => null);
      const who = me?.user ? ` as ${me.user.name || me.user.email}` : "";
      console.log(`Connected to ${app}${who}. The token is in learner/.env; /respec sync uses it.`);
      return;
    }
    if (body.error === "authorization_pending") continue;
    if (body.error === "slow_down") wait += 5;
    else if (body.error === "access_denied") fail("Cancelled on the web page. Nothing was saved.");
    else if (body.error === "expired_token") break;
    else fail(`Login failed: ${body.error_description || body.error || `HTTP ${r.status}`}.`);
  }
  fail("The code expired before it was confirmed. Run /respec login again.");
}

async function logout() {
  const [token, issuer] = fileVars(envFile, "RESPEC_TOKEN", "RESPEC_TOKEN_APP");
  if (!token) return console.log("This folder isn't connected to a Respec account.");
  connect(null, null);
  if (issuer !== app)
    return console.log(
      `Removed the token from learner/.env without sending it to ${app}: it was issued by ${issuer || "an unknown app"}, ` +
        "so it stays valid there until it expires.",
    );
  const res = await api("/sign-out", { token, body: {} }).catch(() => null);
  if (res?.ok) console.log(`Disconnected from ${app} and removed the token from learner/.env.`);
  else
    console.log(
      `Removed the token from learner/.env, but ${app} didn't confirm the sign-out` +
        `${res ? ` (HTTP ${res.status})` : " (not reachable)"}, so it stays valid there until it expires.`,
    );
}

await (args.includes("--logout") ? logout() : login());
