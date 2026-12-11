#!/usr/bin/env node
// Uploads progress to the Respec web app, for /respec sync. One way: the app keeps the latest copy
// and never changes anything here. Needs /respec login first (RESPEC_TOKEN in learner/.env).
//
// What goes up: learner/state.json as it is (the whole file), and LLM usage totals per module computed from
// learner/usage/usage.jsonl (requests, input and output tokens, model names). Never the CV,
// profile.md, module files, single requests, prompts, responses, .env or keys.
//
// Usage:
//   node scripts/sync.mjs          until the learner has agreed: prints what would go up, uploads nothing (exit 2)
//   node scripts/sync.mjs --yes=<code>    after the learner said yes: uploads and remembers the agreement;
//                                         the code is the one the preview printed
//
// The agreement is RESPEC_SYNC_CONSENT in learner/.env (never the process environment): CONSENT below
// plus a short hash of the token, so it holds only for the login that was previewed, and a newer login
// or a new CONSENT gets a fresh preview. Login and logout also clear it. When the list of what goes up
// changes, bump CONSENT. The token is sent only to the app that issued it (RESPEC_TOKEN_APP).

import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { envVar, fileVars, setEnvVars } from "./lib/env.mjs";
import { loadUsage } from "./lib/usage.mjs";

const CONSENT = "1";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const learnerDir = process.env.RESPEC_LEARNER_DIR ? resolve(process.env.RESPEC_LEARNER_DIR) : join(root, "learner");
const envFile = join(learnerDir, ".env");
const app = (envVar(envFile, "RESPEC_APP_URL") || "https://app.getrespec.dev").replace(/\/+$/, "");

function fail(message) {
  console.error(message);
  process.exit(1);
}

/** A token count, or 0 when the row has none or something else ("12", -1, 0.5, NaN). */
const count = (n) => (Number.isSafeInteger(n) && n >= 0 ? n : 0);

/** Per-module totals; the single requests stay on this computer. Only counts and model names go up. */
function usageTotals(records) {
  const out = Object.create(null); // a module named "constructor" must not hit Object.prototype
  for (const r of records) {
    const m = (out[typeof r.module === "string" ? r.module : "unknown"] ??= { requests: 0, input_tokens: 0, output_tokens: 0, models: [] });
    m.requests++;
    m.input_tokens += count(r.input_tokens);
    m.output_tokens += count(r.output_tokens);
    const model = r.response_model ?? r.model;
    if (typeof model === "string" && model && !m.models.includes(model)) m.models.push(model);
  }
  return out;
}

async function main() {
  const [token, issuer, consent] = fileVars(envFile, "RESPEC_TOKEN", "RESPEC_TOKEN_APP", "RESPEC_SYNC_CONSENT");
  if (!token) fail("This folder isn't connected to a Respec account. Type /respec login first.");
  if (issuer !== app)
    fail(`The saved login is for ${issuer || "an unknown app"}, not ${app}, so it wasn't sent. Type /respec login again; nothing was uploaded.`);
  // Names this login and agreement version without revealing the token.
  const agreement = `${CONSENT}-${createHash("sha256").update(token).digest("hex").slice(0, 12)}`;
  const stateFile = join(learnerDir, "state.json");
  if (!existsSync(stateFile)) fail("There is no learner/state.json yet. Type /respec start first.");
  let state;
  try {
    state = JSON.parse(readFileSync(stateFile, "utf8"));
  } catch {
    fail("learner/state.json isn't valid JSON, so nothing was uploaded.");
  }
  const usage = usageTotals(loadUsage(join(learnerDir, "usage", "usage.jsonl")));
  const modules = Object.entries(usage);
  const body = JSON.stringify(modules.length ? { state, usage } : { state });
  const kb = Math.max(1, Math.round(Buffer.byteLength(body) / 1024));

  if (consent !== agreement && !process.argv.includes(`--yes=${agreement}`)) {
    if (process.argv.some((a) => a.startsWith("--yes")))
      console.log("That yes was for another login or an older preview, so nothing was sent. Here is the preview again.");
    console.log(`Ready to upload ${kb} KB to ${app}:`);
    console.log(
      "- learner/state.json, the whole file as it is, for example: your name, current role, years of experience, weekly hours, target market, " +
        "language and preferences; placement results; target role; curriculum and module progress with quiz " +
        "and assignment scores; weak points; history; notes. Free text in it goes up word for word.",
    );
    // Always named, even before the first request, because this agreement also covers later syncs.
    console.log(
      `- LLM usage totals per module from learner/usage/usage.jsonl (requests, input and output tokens, model names)` +
        (modules.length
          ? `: ${modules.map(([id, m]) => `${id} ${m.requests} request${m.requests === 1 ? "" : "s"}`).join(", ")}.`
          : ": none yet; later syncs include them once there are any."),
    );
    console.log("Not uploaded: your CV, profile.md, module files (lessons, assignments, your work), single LLM requests, prompts, responses, .env and API keys.");
    console.log(`Nothing was uploaded. If the learner agrees, run: node scripts/sync.mjs --yes=${agreement}`);
    process.exit(2);
  }

  let res;
  try {
    res = await fetch(`${app}/api/sync`, {
      method: "POST",
      // Origin: Better Auth's CSRF check refuses a bearer-token POST without one (see login.mjs).
      headers: { "content-type": "application/json", origin: app, authorization: `Bearer ${token}` },
      body,
    });
  } catch {
    fail(`Can't reach ${app}. Check RESPEC_APP_URL and your connection; nothing was uploaded.`);
  }
  if (res.status === 401) fail("The connection to your Respec account has ended. Type /respec login again; nothing was uploaded.");
  if (!res.ok) {
    const detail = await res.json().then((j) => j.error).catch(() => null);
    fail(`${app} refused the upload (HTTP ${res.status})${detail ? `: ${detail}` : ""}.`);
  }
  setEnvVars(envFile, { RESPEC_SYNC_CONSENT: agreement });
  const what = modules.length ? `learner/state.json and LLM usage for ${modules.length} module${modules.length === 1 ? "" : "s"}` : "learner/state.json";
  console.log(`Uploaded ${what} (${kb} KB). See it at ${app}/home.`);
}

await main();
