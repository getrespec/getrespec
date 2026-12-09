#!/usr/bin/env node
// Uploads progress to the Respec web app, for /respec sync. One way: the app keeps the latest copy
// and never changes anything here. Needs /respec login first (RESPEC_TOKEN in learner/.env).
//
// What goes up: learner/state.json as it is, and LLM usage totals per module computed from
// learner/usage/usage.jsonl (requests, input and output tokens, model names). Never the CV,
// profile.md, module files, single requests, prompts, responses, .env or keys.
//
// Usage:
//   node scripts/sync.mjs          until the learner has agreed: prints what would go up, uploads nothing (exit 2)
//   node scripts/sync.mjs --yes    after the learner said yes: uploads and remembers the agreement
//
// The agreement is RESPEC_SYNC_CONSENT in learner/.env, set to CONSENT below. When the list of
// what goes up changes, bump CONSENT so learners are asked again.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { envVar, setEnvVar } from "./lib/env.mjs";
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

/** Per-module totals; the single requests stay on this computer. */
function usageTotals(records) {
  const out = {};
  for (const r of records) {
    const m = (out[r.module ?? "unknown"] ??= { requests: 0, input_tokens: 0, output_tokens: 0, models: [] });
    m.requests++;
    m.input_tokens += r.input_tokens ?? 0;
    m.output_tokens += r.output_tokens ?? 0;
    const model = r.response_model ?? r.model;
    if (model && !m.models.includes(model)) m.models.push(model);
  }
  return out;
}

async function main() {
  const token = envVar(envFile, "RESPEC_TOKEN");
  if (!token) fail("This folder isn't connected to a Respec account. Type /respec login first.");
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

  if (envVar(envFile, "RESPEC_SYNC_CONSENT") !== CONSENT && !process.argv.includes("--yes")) {
    console.log(`Ready to upload ${kb} KB to ${app}:`);
    console.log(
      "- learner/state.json: your name, current role, years of experience, weekly hours, target market, " +
        "language and preferences; placement results; target role; curriculum and module progress with quiz " +
        "and assignment scores; weak points; history; notes.",
    );
    if (modules.length)
      console.log(
        `- LLM usage totals per module from learner/usage/usage.jsonl (requests, input and output tokens, model names): ` +
          modules.map(([id, m]) => `${id} ${m.requests} request${m.requests === 1 ? "" : "s"}`).join(", ") + ".",
      );
    console.log("Not uploaded: your CV, profile.md, module files (lessons, assignments, your work), single LLM requests, prompts, responses, .env and API keys.");
    console.log("Nothing was uploaded. If the learner agrees, run: node scripts/sync.mjs --yes");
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
  setEnvVar(envFile, "RESPEC_SYNC_CONSENT", CONSENT);
  const what = modules.length ? `learner/state.json and LLM usage for ${modules.length} module${modules.length === 1 ? "" : "s"}` : "learner/state.json";
  console.log(`Uploaded ${what} (${kb} KB). See it at ${app}/home.`);
}

await main();
