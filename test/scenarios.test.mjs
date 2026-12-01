// Consistency checks for the virtual customer scenarios in data/scenarios/. Run: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "data/scenarios");
const SECTIONS = ["Company", "Problem", "Data", "Stakeholders", "Hidden facts", "Pushback", "Entry points"];
const RUBRIC = ["Discovery", "Scoping", "Build", "Demo and pushback", "Reasoning and understanding"];

const scenarios = readdirSync(dir)
  .filter((f) => f.endsWith(".md") && f !== "README.md")
  .map((f) => {
    const text = readFileSync(join(dir, f), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const field = (k) => front.match(new RegExp(`^${k}: (.*)$`, "m"))?.[1]?.trim();
    const section = (name) => text.split(new RegExp(`^## ${name}$`, "m"))[1]?.split(/^## /m)[0] ?? "";
    const entryPoints = (field("entry_points") ?? "").replace(/[[\]]/g, "").split(",").map((s) => s.trim()).filter(Boolean);
    const facts = [...section("Hidden facts").matchAll(/^\| (H\d+|D\d+) \|.*\| ([^|]+) \|$/gm)].map(([, id, scope]) => ({ id, scope: scope.trim() }));
    return { f, text, field, section, entryPoints, facts };
  });

const appliesTo = (scope, role) => {
  if (scope === "all") return true;
  const except = scope.match(/^all except (.+)$/)?.[1];
  if (except) return !except.split(",").map((s) => s.trim()).includes(role);
  return scope.split(",").map((s) => s.trim()).includes(role);
};

test("there is at least one scenario", () => assert.ok(scenarios.length > 0));

for (const s of scenarios) {
  test(`${s.f}: front matter, sections, and entry points`, () => {
    assert.equal(s.field("id"), s.f.replace(/\.md$/, ""), "id matches the file name");
    assert.match(s.field("status") ?? "", /^(draft|ready)$/);
    for (const name of SECTIONS) assert.ok(s.section(name).trim(), `missing section: ${name}`);
    assert.ok(s.entryPoints.length > 0, "no entry_points");
    for (const role of s.entryPoints) {
      assert.ok(existsSync(join(root, "data/roles", `${role}.md`)), `entry point ${role} has no role pack`);
      assert.match(s.section("Entry points"), new RegExp(`^### ${role}$`, "m"), `no ### ${role} section`);
    }
    const learnerFacing = s.section("Entry points").split("\n").filter((l) => !l.includes("*Agent only")).join("\n");
    assert.doesNotMatch(learnerFacing, /\b[HD]\d+\b/, "entry points refer to a hidden fact ID outside an *Agent only* sentence");
  });

  test(`${s.f}: hidden facts have unique IDs and enough per entry point`, () => {
    const ids = s.facts.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, "duplicate fact IDs");
    for (const role of s.entryPoints) {
      const n = s.facts.filter((x) => appliesTo(x.scope, role)).length;
      assert.ok(n >= 5, `${role}: ${n} hidden facts, needs at least 5`);
    }
  });

  test(`${s.f}: every entry point's rubric has the five items and totals 100`, () => {
    for (const role of s.entryPoints) {
      const block = s.section("Entry points").split(new RegExp(`^### ${role}$`, "m"))[1].split(/^### /m)[0];
      const rows = [...block.matchAll(/^\| ([A-Z][^|]+?) \| (\d+) \|$/gm)].map(([, item, w]) => [item, Number(w)]);
      assert.deepEqual(rows.map(([item]) => item), RUBRIC, `${role}: rubric items`);
      assert.equal(rows.reduce((sum, [, w]) => sum + w, 0), 100, `${role}: weights`);
    }
  });
}

test("every role pack whose capstone links a scenario is one of its entry points", () => {
  for (const f of readdirSync(join(root, "data/roles")).filter((x) => x.endsWith(".md") && !x.startsWith("_") && x !== "README.md")) {
    const role = f.replace(/\.md$/, "");
    for (const [, id] of readFileSync(join(root, "data/roles", f), "utf8").matchAll(/\]\(\.\.\/scenarios\/([a-z-]+)\.md\)/g)) {
      const s = scenarios.find((x) => x.field("id") === id);
      assert.ok(s, `${f} links missing scenario ${id}`);
      assert.ok(s.entryPoints.includes(role), `${id} has no entry point for ${role}`);
    }
  }
});
