// The few things the terminal dashboard hands to the operating system: clipboard, browser, default app.
import { spawn } from "node:child_process";
import type { Strings } from "../i18n";

/** Runs a command; resolves true when it exits 0. Never throws: a missing tool just resolves false. */
function run(cmd: string, args: string[], input?: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const p = spawn(cmd, args, { stdio: [input == null ? "ignore" : "pipe", "ignore", "ignore"], windowsHide: true });
      p.on("error", () => resolve(false));
      p.on("exit", (code) => resolve(code === 0));
      if (input != null) p.stdin!.end(input);
    } catch {
      resolve(false);
    }
  });
}

export async function copyText(text: string): Promise<boolean> {
  if (process.platform === "darwin") return run("pbcopy", [], text);
  if (process.platform === "win32") return run("clip", [], text);
  for (const [cmd, ...args] of [["wl-copy"], ["xclip", "-selection", "clipboard"], ["xsel", "--clipboard", "--input"]]) {
    if (await run(cmd, args, text)) return true;
  }
  return false;
}

/** Opens a file or URL with the system's default app. */
export function openPath(target: string): Promise<boolean> {
  if (process.platform === "darwin") return run("open", [target]);
  if (process.platform === "win32") return run("cmd", ["/c", "start", "", target]);
  return run("xdg-open", [target]);
}

/** Opens a page of the web dashboard, if its server (scripts/serve.mjs) is running. */
export async function openInBrowser(port: number, hash: string, t: Strings): Promise<string> {
  const base = `http://127.0.0.1:${port}/`;
  try {
    const r = await fetch(`${base}api/version`, { signal: AbortSignal.timeout(800) });
    if (!r.ok) throw new Error();
  } catch {
    return t.tui.serverOff;
  }
  const url = base + hash;
  return (await openPath(url)) ? t.tui.opened(url) : t.tui.openFailed;
}
