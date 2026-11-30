// The terminal dashboard (source in dashboard/src/tui, built into dashboard/dist-tui/tui.mjs).
// Run: node --test test/*.test.mjs. After changing dashboard/src, rebuild first: cd dashboard && npm run build
import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, truncateSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const demoDir = join(root, "examples/learner-demo");
const modern = Number(process.versions.node.split(".")[0]) >= 22;
const skip = !modern && "the terminal dashboard needs Node 22";
const tui = modern ? await import(pathToFileURL(join(root, "dashboard/dist-tui/tui.mjs")).href) : null;
const plain = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
const ESC = "\x1b";
const KEY = { down: "\x1b[B", right: "\x1b[C", enter: "\r", esc: ESC };

// The live app on a fake terminal; always unmounted, so a failing test doesn't keep the process alive.
async function withSession(dir, width, height, fn) {
  const s = tui.session(dir, width, height);
  try {
    await s.tick();
    await fn(s);
  } finally {
    s.unmount();
  }
}

// A copy of the sample learner, to change without touching the example.
function learner(change) {
  const dir = mkdtempSync(join(tmpdir(), "respec-tui-"));
  cpSync(demoDir, dir, { recursive: true });
  if (change) {
    const p = join(dir, "state.json");
    const s = JSON.parse(readFileSync(p, "utf8"));
    change(s);
    writeFileSync(p, JSON.stringify(s));
  }
  return dir;
}

// Terminal columns, counted by hand: wide CJK and emoji take two, combining marks none (independent of the code under test).
const columns = (s) => [...plain(s).replace(/\p{M}/gu, "")].reduce((n, ch) => n + (/[ᄀ-ᅟ⺀-꓏가-힣豈-﫿＀-｠\u{1f300}-\u{1faff}]/u.test(ch) ? 2 : 1), 0);

test("printed once, it shows the next step, progress, and the curriculum", { skip }, () => {
  const out = plain(tui.renderOnce(demoDir, 80));
  for (const s of ["m04 · Structured output and schema validation", "◉ Quiz", "/respec next", "27%", "4 of 15 modules completed", "13 / 85 h", "Passed after review · Assignment 74", "m14  Portfolio"]) {
    assert.ok(out.includes(s), s);
  }
});

test("the command prints once without a terminal, and explains a missing state", { skip }, () => {
  const run = (...a) => execFileSync("node", [join(root, "scripts/tui.mjs"), ...a], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } });
  const out = run("--learner", "examples/learner-demo");
  assert.match(out, /^Respec {2}Senior Frontend Developer → Applied AI Engineer/);
  assert.ok(!out.includes(ESC));
  assert.match(run("--learner", mkdtempSync(join(tmpdir(), "respec-"))), /\/respec start/);
});

test("on Node before 22 the command says what to use instead", { skip: modern && "this is Node 22 or later" }, () => {
  let err = "";
  try {
    execFileSync("node", [join(root, "scripts/tui.mjs"), "--once"], { encoding: "utf8", stdio: "pipe" });
  } catch (e) {
    err = e.stderr;
  }
  assert.match(err, /needs Node 22[\s\S]*scripts\/serve\.mjs/);
});

test("tabs, the module list, a module's tabs and back", { skip }, () =>
  withSession(demoDir, 80, 30, async (s) => {
    assert.match(plain(s.frame()), /Overview[\s\S]*Next step/);
    await s.press("2");
    assert.match(plain(s.frame()), /› ✓ m00/, "the cursor starts on the first module, marked without color");
    await s.press(KEY.down, KEY.down, KEY.down, KEY.enter);
    let f = plain(s.frame());
    assert.match(f, /← m03 · Prompt and context design/);
    assert.match(f, /74\/100 · Passed/, "a completed module opens on its evaluation");
    await s.press(KEY.right);
    assert.match(plain(s.frame()), /› assignment-remedial-1\.md/, "the files tab lists the module's files");
    await s.press(KEY.down, KEY.enter);
    f = plain(s.frame());
    assert.match(f, /^assignment\.md$/m);
    assert.match(f, /1 │ /, "a file shows with line numbers");
    await s.press(KEY.esc);
    assert.match(plain(s.frame()), /› assignment\.md/, "esc goes back to the file list");
    await s.press(KEY.esc);
    assert.match(plain(s.frame()), /Curriculum[\s\S]*› ✓ m03/, "and then to the list it came from");
  }));

test("search and the status filter narrow the list", { skip }, () =>
  withSession(demoDir, 80, 30, async (s) => {
    await s.press("/", "p", "r", "o", "m", "p", "t", KEY.enter);
    let f = plain(s.frame());
    assert.match(f, /m03  Prompt and context design/);
    assert.ok(!f.includes("m00"));
    await s.press(KEY.esc, "f");
    f = plain(s.frame());
    assert.match(f, /Showing: In progress/);
    assert.match(f, /m04/);
    assert.ok(!f.includes("m03"));
  }));

test("enter on the overview opens the active module where the learner is", { skip }, () =>
  withSession(demoDir, 80, 30, async (s) => {
    await s.press(KEY.enter);
    const f = plain(s.frame());
    assert.match(f, /← m04 · Structured output/);
    assert.match(f, /◉ Quiz/);
  }));

test("a long screen scrolls and shows where it is", { skip }, () =>
  withSession(demoDir, 80, 14, async (s) => {
    await s.press("2");
    assert.match(plain(s.frame()), /1–\d+\/\d+$/m);
  }));

test("no line is wider than the terminal, with wide characters too", { skip }, async () => {
  const dir = learner((st) => {
    st.curriculum.modules.find((m) => m.id === "m02").title = "大規模言語モデルのAPI統合とストリーミング処理の基本と応用を学ぶ";
    st.history.push({ date: "2026-11-30", event: "🎉 m04 完了 👍 e\u0301te\u0301" });
  });
  for (const width of [40, 60, 100]) {
    for (const tab of ["1", "2", "4"]) {
      await withSession(dir, width, 24, async (s) => {
        await s.press(tab);
        for (const l of s.frame().split("\n")) assert.ok(columns(l) <= width, `${width} tab ${tab}: ${plain(l)}`);
      });
    }
  }
  await withSession(dir, 30, 24, async (s) => assert.match(plain(s.frame()), /^Needs at least 40×12/));
});

test("Turkish is built in; other languages come from learner/ui-strings.json", { skip }, () => {
  const tr = learner((s) => (s.learner.language = "tr"));
  assert.match(plain(tui.renderOnce(tr)), /Sıradaki adım[\s\S]*%27/);
  const de = learner((s) => (s.learner.language = "de"));
  writeFileSync(join(de, "ui-strings.json"), JSON.stringify({ language: "de", strings: { next: "Nächster Schritt", tui: { tabs: ["Übersicht"] } } }));
  const out = plain(tui.renderOnce(de));
  assert.match(out, /Nächster Schritt/);
  assert.match(out, /Progress/, "keys the file lacks stay English");
});

test("control characters in learner files never reach the terminal", { skip }, async () => {
  const dir = learner((s) => {
    s.curriculum.modules.find((m) => m.id === "m04").title = "Evil\x1b]52;c;aGk=\x07\x1b[2J title\x9b";
    s.history.push({ date: "2026-11-30", event: "\x1b[1A moved up" });
  });
  writeFileSync(join(dir, "modules/m04/lesson.md"), "# T\n\nBell \x07 and \x1b[31mred\x1b[0m text\n");
  const once = tui.renderOnce(dir);
  assert.match(plain(once), /Evil\]52;c;aGk=\[2J title/);
  await withSession(dir, 80, 30, async (s) => {
    await s.press(KEY.enter); // m04 has no quiz file yet, so it opens on the lesson
    // The ESC is gone; what's left of the sequence shows as plain text.
    assert.match(plain(s.frame()), /Bell {2}and \[31mred\[0m text/);
    for (const out of [once, s.frame()]) {
      assert.ok(!/[\x00-\x09\x0b-\x1a\x1c-\x1f\x7f-\x9f]/.test(out), "a control character other than ESC");
      assert.ok(!/\x1b(?!\[[0-9;]*m)/.test(out.replace(/\x1b\[\?[0-9;]*[hl]/g, "").replace(/\x1b\[[0-9]*[ABCDGJKH]/g, "")), "an escape sequence that isn't ours");
    }
  });
});

test("file names with control characters show as one clean row; the file still opens", { skip }, async () => {
  const dir = learner();
  const name = "evil\nname\x1b[2J\x1b[31m.md";
  writeFileSync(join(dir, "modules/m04", name), "hello from the file\n");
  await withSession(dir, 80, 30, async (s) => {
    await s.press(KEY.enter, KEY.right); // m04 opens on the lesson; files is next
    let f = s.frame();
    assert.match(plain(f), /^› evil name\[2J\[31m\.md$/m, "one row, controls removed");
    await s.press(KEY.enter);
    f = s.frame();
    assert.match(plain(f), /^evil name\[2J\[31m\.md$/m);
    assert.match(plain(f), /1 │ hello from the file/, "the raw name still opens the file");
    assert.ok(!f.replace(/\x1b\[[0-9;]*m/g, "").includes("\x1b"), "no escape sequence from the name");
  });
});

test("a huge file reads only its first 512 KB", { skip }, async () => {
  const dir = learner();
  const big = join(dir, "modules/m04/work-big.txt");
  writeFileSync(big, "first line\n");
  truncateSync(big, 3 * 1024 ** 3); // 3 GB, sparse: reading it whole would fail or exhaust memory
  await withSession(dir, 80, 30, async (s) => {
    await s.press(KEY.enter, KEY.right, KEY.down, KEY.down, KEY.enter); // examples/extract.ts, lesson.md, work-big.txt
    const f = plain(s.frame());
    assert.match(f, /^work-big\.txt$/m);
    assert.match(f, /Binary file; not shown\./, "the zeros after the first line read as binary, from the first 512 KB only");
  });
  const text = join(dir, "modules/m04/long.md");
  writeFileSync(text, "x".repeat(600 * 1024));
  await withSession(dir, 80, 30, async (s) => {
    await s.press(KEY.enter, KEY.right, KEY.down, KEY.down, KEY.enter); // examples/extract.ts, lesson.md, long.md, …
    const f = plain(s.frame());
    assert.match(f, /^long\.md$/m);
    assert.match(f, /Only the first 512 KB are shown\./);
  });
});
