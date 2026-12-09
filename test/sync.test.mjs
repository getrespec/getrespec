// Tests for scripts/sync.mjs against a fake app. Run: node --test test/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let server, app, uploads, status;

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
after(() => server.close());

function learner(env) {
  const dir = mkdtempSync(join(tmpdir(), "respec-sync-"));
  cpSync(join(root, "examples", "learner-demo"), dir, { recursive: true });
  writeFileSync(join(dir, ".env"), env);
  writeFileSync(join(dir, "cv.md"), "PRIVATE CV");
  return dir;
}
const run = (args, dir) =>
  new Promise((done) =>
    execFile(process.execPath, [join(root, "scripts", "sync.mjs"), ...args], { env: { ...process.env, RESPEC_LEARNER_DIR: dir, RESPEC_APP_URL: app, RESPEC_TOKEN: "", RESPEC_SYNC_CONSENT: "" } }, (err, stdout, stderr) =>
      done({ code: err?.code ?? 0, out: stdout + stderr }),
    ),
  );

test("first run: shows what would go up and uploads nothing", async () => {
  uploads = [];
  const { code, out } = await run([], learner("RESPEC_TOKEN=tok1\n"));
  assert.equal(code, 2, out);
  assert.match(out, /learner\/state\.json/);
  assert.match(out, /m02 \d+ requests/);
  assert.match(out, /Nothing was uploaded/);
  assert.equal(uploads.length, 0);
});

test("--yes: uploads state and per-module totals only, then remembers the agreement", async () => {
  uploads = [];
  status = 200;
  const dir = learner("OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=tok1\n");
  const first = await run(["--yes"], dir);
  assert.equal(first.code, 0, first.out);
  const [u] = uploads;
  assert.equal(u.path, "/api/sync");
  assert.equal(u.headers.authorization, "Bearer tok1");
  assert.equal(u.headers.origin, app);
  assert.deepEqual(Object.keys(u.body), ["state", "usage"]);
  assert.deepEqual(u.body.state, JSON.parse(readFileSync(join(dir, "state.json"), "utf8")));
  assert.deepEqual(Object.keys(u.body.usage.m02), ["requests", "input_tokens", "output_tokens", "models"]);
  assert.ok(!JSON.stringify(u.body).includes("PRIVATE CV") && !JSON.stringify(u.body).includes("sk-keep"));
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=tok1\nRESPEC_SYNC_CONSENT=1\n");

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
  const ended = await run(["--yes"], learner("RESPEC_TOKEN=old\n"));
  assert.equal(ended.code, 1);
  assert.match(ended.out, /\/respec login again/);
});
