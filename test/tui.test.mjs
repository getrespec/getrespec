// scripts/tui.mjs: the terminal dashboard. Run: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { progress, render, stringsFor, viewport, visibleLength } from "../scripts/lib/tui.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const demo = () => JSON.parse(readFileSync(join(root, "examples/learner-demo/state.json"), "utf8"));
const screen = (s, opts) => render(s, opts).join("\n");

test("the numbers match the web dashboard's for the sample learner", () => {
  const p = progress(demo());
  assert.deepEqual([p.pct, p.hoursDone, p.hoursTotal, p.quizAvg, p.assignAvg, p.levelIdx], [27, 13, 85, 85, 80, 0]);
});

test("the sample learner's screen shows the next step, progress, and the started phase", () => {
  const out = screen(demo(), { width: 80 });
  for (const s of ["m04 · Structured output and schema validation", "◉ Quiz", "/respec next", "27%", "4 of 15 modules completed", "13 / 85 h", "Passed after review · Assignment 74", "Due for review"]) {
    assert.ok(out.includes(s), s);
  }
  // Locked phases stay one line, like the closed sections on the web page.
  assert.ok(!out.includes("m05"));
});

test("no line is wider than the terminal, with or without color", () => {
  for (const width of [40, 60, 100]) {
    for (const color of [false, true]) {
      const lines = render(demo(), { width, color, live: true, strings: stringsFor("tr") });
      for (const l of lines) assert.ok(visibleLength(l) <= width, `${width}${color ? " color" : ""}: ${l}`);
    }
  }
  assert.ok(!screen(demo(), { color: false }).includes("\x1b"));
  assert.ok(screen(demo(), { color: true }).includes("\x1b["));
});

test("the next step follows the learner's place in the flow", () => {
  const s = demo();
  s.target_role = null;
  assert.match(screen(s), /\/respec role/);
  const plan = demo();
  plan.curriculum.modules = [];
  assert.match(screen(plan), /No curriculum for Applied AI Engineer yet[\s\S]*\/respec plan/);
  const submit = demo();
  submit.curriculum.modules.find((m) => m.id === "m04").stage = "assignment";
  assert.match(screen(submit), /\/respec submit/);
  const done = demo();
  for (const m of done.curriculum.modules) Object.assign(m, { status: "completed", stage: "done" });
  assert.match(screen(done), /Curriculum complete[\s\S]*\/respec update-trends/);
  assert.match(screen(done), /Master/);
});

test("Turkish is built in; other languages come from learner/ui-strings.json", () => {
  assert.match(screen(demo(), { strings: stringsFor("tr") }), /Sıradaki adım[\s\S]*%27/);
  const de = stringsFor("de", { language: "de", strings: { next: "Nächster Schritt", toLevel1: { one: "Noch {0} Modul", other: "Noch {0} Module" } } });
  const out = screen(demo(), { strings: de });
  assert.match(out, /Nächster Schritt/);
  assert.match(out, /Noch 2 Module/);
  assert.match(out, /Due for review/, "keys the file lacks stay English");
  assert.match(screen(demo(), { strings: stringsFor("de", { language: "fr", strings: { next: "Étape" } }) }), /Next step/, "a file for another language is ignored");
});

test("widths are counted in terminal columns: wide CJK and emoji take two, combining marks none", () => {
  // Expected widths set by hand, not by the function under test.
  const cases = [["abc", 3], ["日本語", 6], ["한국어", 6], ["ｱ", 1], ["Ａ", 2], ["👍", 2], ["👨‍👩‍👧", 2], ["e\u0301", 1], ["ǹ", 1], ["Çırak", 5], ["█░●◉○✓▶·→…─", 11], ["\x1b[1mok\x1b[0m", 2]];
  for (const [s, cols] of cases) assert.equal(visibleLength(s), cols, JSON.stringify(s));
});

test("lines with wide characters still fit the terminal and keep the right-hand column", () => {
  const s = demo();
  const m02 = s.curriculum.modules.find((m) => m.id === "m02");
  m02.title = "大規模言語モデルのAPI統合とストリーミング処理の基本と応用を学ぶ";
  s.history.push({ date: "2026-11-30", event: "🎉 m04 完了 👍 e\u0301te\u0301" });
  for (const width of [40, 60, 80]) {
    for (const l of render(s, { width, live: true, color: true })) assert.ok(visibleLength(l) <= width, `${width}: ${l}`);
  }
  const line = render(s, { width: 80 }).find((l) => l.includes("m02"));
  // 2 + "✓ " 2 + "m02  " 5 = 9 columns before the title; the result is flush right.
  assert.ok(line.endsWith("Quiz 100% · Assignment 86"), line);
  assert.ok(line.includes("…"), line);
  assert.equal(visibleLength(line), 80);
});

test("control characters in state.json or ui-strings.json never reach the terminal", () => {
  const s = demo();
  s.curriculum.modules.find((m) => m.id === "m04").title = "Evil\x1b]52;c;aGk=\x07\x1b[2J title\x9b";
  s.history.push({ date: "2026-11-30", event: "\x1b[1A moved up" });
  s.weak_points[0].concept = "bell\x07";
  const strings = stringsFor("de", { language: "de", strings: { next: "Next\x1b[31m red" } });
  for (const color of [false, true]) {
    const out = screen(s, { color, strings });
    // Only our own color codes (ESC [ digits m) may remain.
    assert.ok(!/[\x00-\x09\x0b-\x1a\x1c-\x1f\x7f-\x9f]/.test(out), "a control character other than ESC");
    assert.ok(!/\x1b(?!\[[0-9;]*m)/.test(out), "an escape sequence that isn't a color");
    assert.match(out, /Evil\]52;c;aGk=\[2J title/);
  }
});

test("a screen taller than the terminal keeps the next step and the key hints, and scrolls the middle", () => {
  const lines = render(demo(), { width: 80, live: true });
  assert.equal(lines[lines.head - 1], "In your agent, type /respec next");
  const v = viewport(lines, 20, 0);
  assert.equal(v.lines.length, 20);
  assert.deepEqual(v.lines.slice(0, lines.head), lines.slice(0, lines.head));
  assert.deepEqual(v.lines.slice(-2), lines.slice(-2));
  assert.equal(v.maxOffset, lines.length - 20);
  const end = viewport(lines, 20, 999);
  assert.equal(end.offset, end.maxOffset, "the offset is clamped");
  assert.equal(end.lines[end.lines.length - 3], lines[lines.length - 3], "the last body line is reachable");
  assert.deepEqual(viewport(lines, 200).lines, [...lines], "a tall terminal shows everything");
  assert.equal(viewport(lines, 5).lines.length, 5, "a tiny terminal shows the top");
});

test("the command prints once without a terminal, and explains a missing state", () => {
  const run = (...a) => execFileSync("node", [join(root, "scripts/tui.mjs"), ...a], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } });
  const out = run("--learner", "examples/learner-demo");
  assert.match(out, /^Respec {2}Senior Frontend Developer → Applied AI Engineer/);
  assert.ok(!out.includes("\x1b"));
  assert.match(run("--learner", mkdtempSync(join(tmpdir(), "respec-"))), /\/respec start/);
});
