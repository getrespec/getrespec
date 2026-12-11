// Tests for scripts/sync.mjs against a fake app. Run: node --test test/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let server, app, uploads, status;
const dirs = [];

before(async () => {
  server = http.createServer(async (req, res) => {
    let body = "";
    for await (const c of req) body += c;
    uploads.push({ path: req.url, headers: req.headers, body: JSON.parse(body) });
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(status === 200 ? { uploadedAt: "x" } : { error: "nope" }));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  app = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

function learner(env) {
  const dir = mkdtempSync(join(tmpdir(), "respec-sync-"));
  dirs.push(dir);
  cpSync(join(root, "examples", "learner-demo"), dir, { recursive: true });
  writeFileSync(join(dir, ".env"), env);
  writeFileSync(join(dir, "cv.md"), "PRIVATE CV");
  return dir;
}
let extraEnv = {};
const login = (token = "tok1") => `RESPEC_TOKEN=${token}\nRESPEC_TOKEN_APP=${app}\n`;
const agreement = (token = "tok1") => `1-${createHash("sha256").update(token).digest("hex").slice(0, 12)}`;
const yes = (token) => `--yes=${agreement(token)}`;
const run = (args, dir) =>
  new Promise((done) =>
    execFile(process.execPath, [join(root, "scripts", "sync.mjs"), ...args], { env: { ...process.env, RESPEC_LEARNER_DIR: dir, RESPEC_APP_URL: app, ...extraEnv } }, (err, stdout, stderr) =>
      done({ code: err?.code ?? 0, out: stdout + stderr }),
    ),
  );

test("first run: shows what would go up and uploads nothing", async () => {
  uploads = [];
  const { code, out } = await run([], learner(login()));
  assert.equal(code, 2, out);
  assert.match(out, /the whole file/);
  assert.match(out, /learner\/state\.json/);
  assert.match(out, /m02 \d+ requests/);
  assert.match(out, /Nothing was uploaded/);
  assert.ok(out.includes(`node scripts/sync.mjs ${yes()}`), out);
  assert.equal(uploads.length, 0);
});

test("--yes: uploads state and per-module totals only, then remembers the agreement", async () => {
  uploads = [];
  status = 200;
  const dir = learner("OPENAI_API_KEY=sk-keep\n" + login());
  const first = await run([yes()], dir);
  assert.equal(first.code, 0, first.out);
  const [u] = uploads;
  assert.equal(u.path, "/api/sync");
  assert.equal(u.headers.authorization, "Bearer tok1");
  assert.equal(u.headers.origin, app);
  assert.deepEqual(Object.keys(u.body), ["state", "usage"]);
  assert.deepEqual(u.body.state, JSON.parse(readFileSync(join(dir, "state.json"), "utf8")));
  assert.deepEqual(Object.keys(u.body.usage.m02), ["requests", "input_tokens", "output_tokens", "models"]);
  assert.ok(!JSON.stringify(u.body).includes("PRIVATE CV") && !JSON.stringify(u.body).includes("sk-keep"));
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), `OPENAI_API_KEY=sk-keep\n${login()}RESPEC_SYNC_CONSENT=${agreement()}\n`);

  const again = await run([], dir); // agreed once: no second question
  assert.equal(again.code, 0, again.out);
  assert.equal(uploads.length, 2);
});

test("not connected, or the connection ended", async () => {
  uploads = [];
  const none = await run(["--yes"], learner("OPENAI_API_KEY=sk-keep\n"));
  assert.equal(none.code, 1);
  assert.match(none.out, /\/respec login/);
  status = 401;
  const ended = await run([yes("old")], learner(login("old")));
  assert.equal(ended.code, 1);
  assert.match(ended.out, /\/respec login again/);
});

test("a login from another app is never sent", async () => {
  uploads = [];
  const { code, out } = await run([yes()], learner("RESPEC_TOKEN=tok1\nRESPEC_TOKEN_APP=https://other.example\n"));
  assert.equal(code, 1);
  assert.match(out, /\/respec login again/);
  assert.equal(uploads.length, 0);
});

test("an exported token or agreement does not count; a stray usage row is skipped", async () => {
  uploads = [];
  extraEnv = { RESPEC_TOKEN: "exported", RESPEC_SYNC_CONSENT: "1" };
  const dir = learner(login());
  appendFileSync(join(dir, "usage", "usage.jsonl"), "null\n");
  const { code, out } = await run([], dir);
  extraEnv = {};
  assert.equal(code, 2, out); // still asks first
  assert.match(out, /m02 \d+ requests/);
  assert.equal(uploads.length, 0);
});

test("usage rows with odd fields upload as counts and model names only", async () => {
  uploads = [];
  status = 200;
  const dir = learner(login());
  appendFileSync(join(dir, "usage", "usage.jsonl"), '{"module":"m02","input_tokens":"12","output_tokens":-5,"model":{"x":1}}\n{"module":"m02","input_tokens":0.5}\n');
  const { code, out } = await run([yes()], dir);
  assert.equal(code, 0, out);
  const { m02 } = uploads[0].body.usage;
  assert.ok(Number.isInteger(m02.input_tokens) && Number.isInteger(m02.output_tokens) && m02.output_tokens >= 0);
  assert.ok(m02.models.every((m) => typeof m === "string"));
});

test("a yes or an agreement for one login never uploads for another", async () => {
  uploads = [];
  status = 200;
  const dir = learner(login("tok2")); // the learner logged in again after the preview for tok1
  for (const args of [[yes("tok1")], ["--yes"]]) {
    const { code, out } = await run(args, dir);
    assert.equal(code, 2, out);
    assert.match(out, /preview again/);
  }
  // an upload for tok1 that finished after the new login wrote its agreement back
  writeFileSync(join(dir, ".env"), login("tok2") + `RESPEC_SYNC_CONSENT=${agreement("tok1")}\n`);
  assert.equal((await run([], dir)).code, 2);
  assert.equal(uploads.length, 0);
});
