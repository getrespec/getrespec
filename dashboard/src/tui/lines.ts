// The terminal dashboard draws everything as lines: one terminal row each, cut to the width by Ink.
// Long text is wrapped here first, so a screen knows how many rows it has and can scroll by row.
import wrapAnsi from "wrap-ansi";

export type Seg = { text: string; color?: string; bold?: boolean; dim?: boolean; italic?: boolean };
/** `key` marks a line that can be selected (a module id, a file path). */
export type Line = { left: Seg[]; right?: Seg[]; key?: string };

// Named colors, so the terminal's theme picks shades that read on its own background.
export const C = { accent: "blueBright", ok: "green", warn: "yellow", bad: "red" } as const;

export const blank = (): Line => ({ left: [] });
export const line = (...left: (Seg | string)[]): Line => ({ left: left.map((s) => (typeof s === "string" ? { text: s } : s)) });

/** Wraps text to `width` columns; continuation rows get `indent` spaces. */
export function wrap(text: string, width: number, style: Omit<Seg, "text"> = {}, first = "", indent = first.length): Line[] {
  const room = Math.max(10, width - indent);
  const rows = wrapAnsi(text, room, { hard: true, trim: true }).split("\n");
  return rows.map((r, i) => ({ left: [{ text: i === 0 ? first : " ".repeat(indent) }, { ...style, text: r }] }));
}

export const bar = (value: number, max: number, size: number) => {
  const n = max > 0 ? Math.round((Math.min(value, max) / max) * size) : 0;
  return "█".repeat(n) + "░".repeat(size - n);
};

// Inline markdown, flattened: the terminal can't show links or emphasis the way the web page does.
const inline = (s: string) =>
  s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, u) => (t === u ? u : `${t} (${u})`))
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(^|[^*\w])[*_]([^*_\s][^*_]*?)[*_](?=[^*\w]|$)/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1");

/** Markdown as terminal lines: headings, lists, quotes, code blocks and tables, wrapped to `width`. */
export function markdown(md: string, width: number): Line[] {
  const out: Line[] = [];
  const push = (...ls: Line[]) => out.push(...ls);
  const gap = () => {
    if (out.length && out[out.length - 1].left.length) push(blank());
  };
  let fence = false;
  let comment = false;
  let para: string[] = [];
  const flush = () => {
    if (para.length) push(...wrap(inline(para.join(" ")), width));
    para = [];
  };
  for (const raw of md.split("\n")) {
    if (/^\s*(```|~~~)/.test(raw)) {
      flush();
      if (!fence) gap();
      fence = !fence;
      if (!fence) push(blank());
      continue;
    }
    if (fence) {
      push({ left: [{ text: "  │ ", dim: true }, { text: raw, color: "cyan" }] });
      continue;
    }
    if (comment || /^\s*<!--/.test(raw)) {
      comment = !/-->\s*$/.test(raw);
      continue;
    }
    const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(raw);
    if (h) {
      flush();
      gap();
      push(...wrap(inline(h[2]), width, h[1].length <= 2 ? { bold: true, color: C.accent } : { bold: true }));
      continue;
    }
    if (!raw.trim()) {
      flush();
      gap();
      continue;
    }
    const li = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(raw);
    if (li) {
      flush();
      const pad = " ".repeat(Math.min(li[1].length, 8));
      const marker = /\d/.test(li[2]) ? `${li[2]} ` : "• ";
      const task = /^\[([ xX])\]\s+/.exec(li[3]);
      const text = task ? `${task[1] === " " ? "☐" : "☑"} ${li[3].slice(task[0].length)}` : li[3];
      push(...wrap(inline(text), width, {}, `${pad}${marker}`));
      continue;
    }
    if (/^\s*>/.test(raw)) {
      flush();
      push(...wrap(inline(raw.replace(/^\s*>\s?/, "")), width, { italic: true }, "│ ").map((l) => ({ left: [{ ...l.left[0], dim: true }, ...l.left.slice(1)] })));
      continue;
    }
    if (/^\s*\|/.test(raw)) {
      flush();
      if (/^\s*\|?[\s:|-]+\|?\s*$/.test(raw)) continue; // the |---| row under a table's header
      push(line(inline(raw.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()).join("  │  "))));
      continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(raw)) {
      flush();
      push(line({ text: "─".repeat(Math.min(width, 40)), dim: true }));
      continue;
    }
    para.push(raw.trim());
  }
  flush();
  while (out.length && !out[out.length - 1].left.length) out.pop();
  return out;
}

/** Code with line numbers; long lines are cut, not wrapped, so line numbers stay meaningful. */
export function code(text: string): Line[] {
  const rows = text.replace(/\n$/, "").split("\n");
  const w = String(rows.length).length;
  return rows.map((r, i) => ({ left: [{ text: `${String(i + 1).padStart(w)} │ `, dim: true }, { text: r }] }));
}
