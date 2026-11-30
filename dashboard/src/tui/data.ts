// Reads learner/ straight from disk for the terminal dashboard (the web app goes through scripts/serve.mjs).
// Read-only: the agent is the only writer of learner/.
import { closeSync, existsSync, openSync, readdirSync, readFileSync, readSync, realpathSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import type { State } from "../types";

const MAX_TEXT = 512 * 1024; // as scripts/serve.mjs
const MAX_FILES = 500;

// Terminal control characters (C0 except tab and newline, DEL, C1) from learner files would be run by
// the terminal: an ESC in a title could move the cursor or write the clipboard. Strip them on read.
const CONTROL = /[\x00-\x08\x0b-\x1f\x7f-\x9f]/g;
export const cleanText = (s: string) => s.replace(/\r\n?/g, "\n").replace(/\t/g, "  ").replace(CONTROL, "");
/** A name from the file system (a file path) as display text: no controls, one line. Keep the raw name for file access. */
export const label = (name: string) => cleanText(name).replace(/\n/g, " ");
export function clean<T>(v: T): T {
  if (typeof v === "string") return cleanText(v).replace(/\n/g, " ") as T;
  if (Array.isArray(v)) return v.map(clean) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) as T;
  return v;
}

const readJson = (p: string): unknown => {
  try {
    return JSON.parse(readFileSync(p, "utf8"));
  } catch {
    return null;
  }
};

export type Loaded =
  | { kind: "ok"; state: State; uiStrings: unknown }
  | { kind: "missing" } // no learner/state.json yet
  | { kind: "unreadable" } // half-written or broken; the next change reloads
  | { kind: "old" }; // schema below 2: run scripts/migrate-state.mjs

export function loadLearner(learnerDir: string): Loaded {
  const sp = join(learnerDir, "state.json");
  if (!existsSync(sp)) return { kind: "missing" };
  const state = readJson(sp) as State | null;
  if (!state || typeof state !== "object" || Array.isArray(state)) return { kind: "unreadable" };
  if ((state.schema_version ?? 1) < 2) return { kind: "old" };
  return { kind: "ok", state: clean(state), uiStrings: clean(readJson(join(learnerDir, "ui-strings.json"))) };
}

const SAFE_ID = /^[A-Za-z0-9_-]+$/;
const isInside = (base: string, p: string) => p === base || p.startsWith(base + sep);

/** Files of learner/modules/<id>/, relative to that folder, hidden folders and node_modules skipped. */
export function moduleFiles(learnerDir: string, id: string): string[] {
  if (!SAFE_ID.test(id)) return [];
  const dir = join(learnerDir, "modules", id);
  let base: string;
  try {
    base = realpathSync(dir);
  } catch {
    return [];
  }
  const out: string[] = [];
  const walk = (d: string, depth: number) => {
    if (depth > 8 || out.length >= MAX_FILES) return;
    let entries;
    try {
      entries = readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    } catch {
      return;
    }
    for (const e of entries) {
      if (e.name.startsWith(".") || e.name === "node_modules") continue;
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p, depth + 1);
      else if (e.isFile()) out.push(relative(base, p).split(sep).join("/"));
      if (out.length >= MAX_FILES) return;
    }
  };
  walk(base, 0);
  return out;
}

export type FileText = { text: string | null; binary: boolean; truncated: boolean; path: string };

/** A module file's text; null text when it's missing or outside the module folder (symlinks followed). */
export function moduleFile(learnerDir: string, id: string, rel: string): FileText {
  const none = { text: null, binary: false, truncated: false, path: "" };
  if (!SAFE_ID.test(id)) return none;
  try {
    const base = realpathSync(join(learnerDir, "modules", id));
    const abs = realpathSync(join(base, rel));
    if (!isInside(base, abs) || !statSync(abs).isFile()) return none;
    // Read at most MAX_TEXT + 1 bytes: a large file under work/ must not fill memory or block the screen.
    const buf = Buffer.alloc(MAX_TEXT + 1);
    const fd = openSync(abs, "r");
    let n = 0;
    try {
      for (let r; n < buf.length && (r = readSync(fd, buf, n, buf.length - n, n)) > 0; ) n += r;
    } finally {
      closeSync(fd);
    }
    const data = buf.subarray(0, n);
    if (data.subarray(0, 8000).includes(0)) return { text: null, binary: true, truncated: false, path: abs };
    return { text: cleanText(data.subarray(0, MAX_TEXT).toString("utf8")), binary: false, truncated: n > MAX_TEXT, path: abs };
  } catch {
    return none;
  }
}

export function moduleJson<T>(learnerDir: string, id: string, rel: string): T | null {
  const f = moduleFile(learnerDir, id, rel);
  if (!f.text) return null;
  try {
    return clean(JSON.parse(f.text)) as T;
  } catch {
    return null;
  }
}
