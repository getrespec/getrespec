// Entry of the terminal dashboard, built into dashboard/dist-tui/tui.mjs (npm run build) and started by
// scripts/tui.mjs. Exports main() for the launcher, and renderOnce() and session() for test/tui.test.mjs.
import { EventEmitter } from "node:events";
import { resolve } from "node:path";
import { render, renderToString } from "ink";
import { stringsFor } from "../i18n";
import { loadLearner } from "./data";
import { blank, type Line } from "./lines";
import { curriculum, header, overview } from "./screens";
import { App, Rows } from "./App";

/** The overview and the curriculum, printed once: for --once, pipes and scripts. */
export function renderOnce(learnerDir: string, columns = 80): string {
  const loaded = loadLearner(learnerDir);
  if (loaded.kind !== "ok") {
    const t = stringsFor("en").t;
    return loaded.kind === "old" ? `${t.oldSchema} node scripts/migrate-state.mjs` : `${t.noState} /respec start`;
  }
  const { t } = stringsFor(loaded.state.learner?.language, loaded.uiStrings);
  const lines: Line[] = [header(t, loaded.state), { left: [{ text: "─".repeat(columns), dim: true }] }, ...overview(t, loaded.state, columns), blank(), ...curriculum(t, loaded.state)];
  return renderToString(<Rows lines={lines} width={columns} />, { columns });
}

const port = () => Number(process.env.RESPEC_DASHBOARD_PORT ?? 4747);

export async function main(argv: string[], root: string) {
  const flag = (n: string) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : undefined);
  const learnerDir = resolve(root, flag("--learner") ?? "learner");
  const interactive = process.stdout.isTTY && process.stdin.isTTY && !argv.includes("--once");
  if (!interactive) {
    process.stdout.write(renderOnce(learnerDir, Math.min(process.stdout.columns || 80, 100)) + "\n");
    return;
  }
  const app = render(<App learnerDir={learnerDir} port={port()} />, { alternateScreen: true, exitOnCtrlC: true });
  await app.waitUntilExit();
}

// ---------- tests ----------

class TestStdout extends EventEmitter {
  frames: string[] = [];
  isTTY = true;
  constructor(public columns: number, public rows: number) {
    super();
  }
  write = (s: string) => {
    this.frames.push(s);
    return true;
  };
}
class TestStdin extends EventEmitter {
  isTTY = true;
  private data: string | null = null;
  write(s: string) {
    this.data = s;
    this.emit("readable");
    this.emit("data", s);
  }
  read = () => {
    const d = this.data;
    this.data = null;
    return d;
  };
  setEncoding() {}
  setRawMode() {}
  resume() {}
  pause() {}
  ref() {}
  unref() {}
}

/** The live app on a fake terminal: press keys, read the last frame. For tests only. */
export function session(learnerDir: string, columns = 80, rows = 30) {
  const stdout = new TestStdout(columns, rows);
  const stdin = new TestStdin();
  const app = render(<App learnerDir={learnerDir} port={1} live columns={columns} rows={rows} />, {
    stdout: stdout as unknown as NodeJS.WriteStream,
    stdin: stdin as unknown as NodeJS.ReadStream,
    debug: true,
    exitOnCtrlC: false,
    patchConsole: false,
  });
  const tick = () => new Promise((r) => setTimeout(r, 30));
  return {
    frame: () => stdout.frames.at(-1) ?? "",
    async press(...keys: string[]) {
      for (const k of keys) {
        stdin.write(k);
        await tick();
      }
    },
    tick,
    unmount: () => app.unmount(),
  };
}

