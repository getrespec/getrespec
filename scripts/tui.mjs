#!/usr/bin/env node
// Respec terminal dashboard: your progress next to your agent, in a second terminal or a split pane.
// Read-only, no dependencies.
//
//   node scripts/tui.mjs                                 follow learner/state.json live (q to quit)
//   node scripts/tui.mjs --once                          print it once and exit
//   node scripts/tui.mjs --learner examples/learner-demo (sample data)
//
// Without a terminal (piped output) it prints once. NO_COLOR turns colors off.

import { readFileSync, existsSync, watch } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { render, stringsFor, viewport } from "./lib/tui.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
const learnerDir = resolve(root, flag("--learner") ?? "learner");
const statePath = join(learnerDir, "state.json");
const out = process.stdout;
const live = out.isTTY && process.stdin.isTTY && !args.includes("--once");
const color = out.isTTY && !("NO_COLOR" in process.env);

const readJson = (p) => {
  try {
    return JSON.parse(readFileSync(p, "utf8"));
  } catch {
    return null;
  }
};

// The layout needs 40 columns; a narrower pane would wrap lines and push the next step off screen.
const MIN_COLUMNS = 40;

function screen() {
  const cols = out.columns || 80;
  if (live && cols < MIN_COLUMNS) return [`Needs ${MIN_COLUMNS} columns. q quits`.slice(0, cols)];
  if (!existsSync(statePath)) return [`No ${statePath} yet. In your agent, type /respec start`];
  const state = readJson(statePath);
  // The agent may be halfway through writing the file; the next change redraws.
  if (!state || typeof state !== "object") return [`Reading ${statePath} …`];
  const strings = stringsFor(state.learner?.language, readJson(join(learnerDir, "ui-strings.json")));
  return render(state, { width: Math.min(cols, 100), color, strings, live });
}

if (!live) {
  out.write(screen().join("\n") + "\n");
  process.exit(0);
}

// Alternate screen, so quitting gives the terminal back as it was. A screen taller than the
// terminal keeps the next step at the top and scrolls the rest with the arrow keys.
let offset = 0, maxOffset = 0;
const draw = () => {
  const v = viewport(screen(), out.rows || 24, offset);
  ({ offset, maxOffset } = v);
  out.write("\x1b[H\x1b[2J" + v.lines.join("\n"));
};
const restore = () => out.write("\x1b[?25h\x1b[?1049l");
out.write("\x1b[?1049h\x1b[?25l");
process.on("exit", restore);
for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(sig, () => process.exit(0));
draw();
out.on("resize", draw);

let timer;
const redraw = () => {
  clearTimeout(timer);
  timer = setTimeout(draw, 150);
};
// Watch the folder, not the file: the agent may replace state.json instead of editing it.
// Before /respec start there's no learner/ yet; check for it every second until there is.
function follow() {
  if (!existsSync(learnerDir)) return void setTimeout(follow, 1000);
  redraw();
  try {
    watch(learnerDir, (_e, file) => {
      if (!file || /^(state|ui-strings)\.json$/.test(String(file))) redraw();
    });
  } catch {
    setInterval(draw, 2000);
  }
}
follow();

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.on("data", (key) => {
  const k = key.toString();
  if (k === "q" || k === "\x03") process.exit(0);
  if (k === "r") draw();
  const step = { "\x1b[A": -1, k: -1, "\x1b[B": 1, j: 1, "\x1b[5~": -10, "\x1b[6~": 10 }[k];
  if (step && maxOffset) {
    offset = Math.min(Math.max(offset + step, 0), maxOffset);
    draw();
  }
});
