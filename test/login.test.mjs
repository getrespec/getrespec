// Tests for scripts/login.mjs against a fake app. Run: node --test test/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let server, app, answer, requests, link, token;
const dirs = [];

// Mimics Better Auth's device-authorization endpoints: pending once, then `answer`.
before(async () => {
  server = http.createServer(async (req, res) => {
    let body = "";
    for await (const c of req) body += c;
    requests.push({ path: req.url, headers: req.headers, body: body && JSON.parse(body) });
    const send = (status, json) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(json));
    if (req.url === "/api/auth/device/code")
      return send(200, { device_code: "dc1", user_code: "ABCDEFGH", verification_uri_complete: link ?? `${app}/device?user_code=ABCDEFGH`, interval: 0, expires_in: 60 });
    if (req.url === "/api/auth/device/token") {
      if (requests.filter((r) => r.path === req.url).length === 1) return send(400, { error: "authorization_pending" });
      return answer === "approve" ? send(200, { access_token: token ?? "tok1" }) : send(400, { error: "access_denied" });
    }
    if (req.url === "/api/auth/get-session") return send(200, { user: { name: "Ada" } });
    if (req.url === "/api/auth/sign-out") return send(req.headers.origin === app ? 200 : 403, {});
    send(404, {});
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  app = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.close();
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

function run(args, learner) {
  return new Promise((resolve) =>
    execFile(process.execPath, [join(root, "scripts", "login.mjs"), ...args], { env: { ...process.env, RESPEC_LEARNER_DIR: learner, RESPEC_APP_URL: app, RESPEC_TOKEN: "" } }, (err, stdout, stderr) =>
      resolve({ code: err?.code ?? 0, out: stdout + stderr }),
    ),
  );
}
function learnerWith(env) {
  const dir = mkdtempSync(join(tmpdir(), "respec-login-"));
  dirs.push(dir);
  writeFileSync(join(dir, ".env"), env);
  return dir;
}

test("login: shows the code, waits, saves the token and its app, clears the old agreement", async () => {
  requests = [];
  answer = "approve";
  const dir = learnerWith("OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=old\nRESPEC_SYNC_CONSENT=1\n");
  const { code, out } = await run(["--no-open"], dir);
  assert.equal(code, 0, out);
  assert.match(out, /ABCD-EFGH/);
  assert.match(out, /as Ada/);
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), `OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=tok1\nRESPEC_TOKEN_APP=${app}\n`);
  assert.equal(requests.find((r) => r.path === "/api/auth/device/code").body.client_id, "respec-agent");
});

test("login: cancelled on the page, nothing saved", async () => {
  requests = [];
  answer = "deny";
  const dir = learnerWith("OPENAI_API_KEY=sk-keep\n");
  const { code, out } = await run(["--no-open"], dir);
  assert.equal(code, 1);
  assert.match(out, /Cancelled/);
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\n");
});

test("login: refuses a link to another site or a malformed token, saves nothing", async () => {
  answer = "approve";
  for ([link, token] of [["https://evil.example/device", undefined], [undefined, "tok1\nOPENAI_API_KEY=x"]]) {
    requests = [];
    const dir = learnerWith("OPENAI_API_KEY=sk-keep\n");
    const { code } = await run(["--no-open"], dir);
    assert.equal(code, 1);
    assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\n");
  }
  link = token = undefined;
});

test("logout: signs the token out with the app's origin and removes it", async () => {
  requests = [];
  const dir = learnerWith(`RESPEC_TOKEN=tok1\nRESPEC_TOKEN_APP=${app}\nOPENAI_API_KEY=sk-keep\nRESPEC_SYNC_CONSENT=1\n`);
  const { code, out } = await run(["--logout"], dir);
  assert.equal(code, 0, out);
  assert.match(out, /Disconnected/);
  assert.equal(requests[0].headers.authorization, "Bearer tok1");
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\n");
});

test("login: without a learner folder, stops before asking the app", async () => {
  requests = [];
  const { code, out } = await run(["--no-open"], join(learnerWith(""), "missing"));
  assert.equal(code, 1);
  assert.match(out, /\/respec start/);
  assert.equal(requests.length, 0);
});

test("logout: a token issued by another app is removed but never sent", async () => {
  requests = [];
  const dir = learnerWith("RESPEC_TOKEN=tok1\nRESPEC_TOKEN_APP=https://other.example\nOPENAI_API_KEY=sk-keep\n");
  const { code, out } = await run(["--logout"], dir);
  assert.equal(code, 0, out);
  assert.match(out, /without sending/);
  assert.equal(requests.length, 0);
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\n");
});

test("logout: not connected", async () => {
  const { code, out } = await run(["--logout"], learnerWith("OPENAI_API_KEY=sk-keep\n"));
  assert.equal(code, 0);
  assert.match(out, /isn't connected/);
});
