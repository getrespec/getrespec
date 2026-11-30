#!/usr/bin/env node
// Respec terminal dashboard: your progress next to your agent, in a second terminal or a split pane.
// Read-only. Its source is dashboard/src/tui; this starts the built copy in dashboard/dist-tui.
//
//   node scripts/tui.mjs                                 interactive, follows learner/ live (q to quit)
//   node scripts/tui.mjs --once                          print the overview once and exit
//   node scripts/tui.mjs --learner examples/learner-demo (sample data)
//
// Without a terminal (piped output) it prints once. NO_COLOR turns colors off.

import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Ink, the terminal UI library inside the bundle, needs Node 22; the other scripts still run on 20.
const major = Number(process.versions.node.split(".")[0]);
if (major < 22) {
  console.error(`The terminal dashboard needs Node 22 or later (you have ${process.versions.node}). The web dashboard works on yours: node scripts/serve.mjs --open`);
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const bundle = join(root, "dashboard", "dist-tui", "tui.mjs");
if (!existsSync(bundle)) {
  console.error("The terminal dashboard isn't built. Run: cd dashboard && npm install && npm run build");
  process.exit(1);
}
const { main } = await import(pathToFileURL(bundle).href);
await main(process.argv.slice(2), root);
