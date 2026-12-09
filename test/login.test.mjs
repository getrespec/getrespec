// Tests for scripts/login.mjs against a fake app. Run: node --test test/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let server, app, answer, requests;

// Mimics Better Auth's device-authorization endpoints: pending once, then `answer`.
before(async () => {
  server = http.createServer(async (req, res) => {
    let body = "";
    for await (const c of req) body += c;
    requests.push({ path: req.url, headers: req.headers, body: body && JSON.parse(body) });
    const send = (status, json) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(json));
    if (req.url === "/api/auth/device/code")
      return send(200, { device_code: "dc1", user_code: "ABCDEFGH", verification_uri_complete: `${app}/device?user_code=ABCDEFGH`, interval: 0, expires_in: 60 });
    if (req.url === "/api/auth/device/token") {
      if (requests.filter((r) => r.path === req.url).length === 1) return send(400, { error: "authorization_pending" });
      return answer === "approve" ? send(200, { access_token: "tok1" }) : send(400, { error: "access_denied" });
    }
    if (req.url === "/api/auth/get-session") return send(200, { user: { name: "Ada" } });
    if (req.url === "/api/auth/sign-out") return send(req.headers.origin === app ? 200 : 403, {});
    send(404, {});
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  app = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

function run(args, learner) {
  return new Promise((resolve) =>
    execFile(process.execPath, [join(root, "scripts", "login.mjs"), ...args], { env: { ...process.env, RESPEC_LEARNER_DIR: learner, RESPEC_APP_URL: app, RESPEC_TOKEN: "" } }, (err, stdout, stderr) =>
      resolve({ code: err?.code ?? 0, out: stdout + stderr }),
    ),
  );
}
function learnerWith(env) {
  const dir = mkdtempSync(join(tmpdir(), "respec-login-"));
  writeFileSync(join(dir, ".env"), env);
  return dir;
}

test("login: shows the code, waits, saves the token next to the existing keys", async () => {
  requests = [];
  answer = "approve";
  const dir = learnerWith("OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=old\n");
  const { code, out } = await run(["--no-open"], dir);
  assert.equal(code, 0, out);
  assert.match(out, /ABCD-EFGH/);
  assert.match(out, /as Ada/);
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\nRESPEC_TOKEN=tok1\n");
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

test("logout: signs the token out with the app's origin and removes it", async () => {
  requests = [];
  const dir = learnerWith("RESPEC_TOKEN=tok1\nOPENAI_API_KEY=sk-keep\n");
  const { code, out } = await run(["--logout"], dir);
  assert.equal(code, 0, out);
  assert.match(out, /Disconnected/);
  assert.equal(requests[0].headers.authorization, "Bearer tok1");
  assert.equal(readFileSync(join(dir, ".env"), "utf8"), "OPENAI_API_KEY=sk-keep\n");
});

test("logout: not connected", async () => {
  const { code, out } = await run(["--logout"], learnerWith("OPENAI_API_KEY=sk-keep\n"));
  assert.equal(code, 0);
  assert.match(out, /isn't connected/);
});
