// The terminal dashboard's screen: learner/state.json drawn as text. Pure functions, so tests can
// render a state without a terminal. scripts/tui.mjs handles the terminal itself.
//
// Numbers follow the web dashboard (dashboard/src/lib.ts: progress, nextAction); strings use the same
// keys as dashboard/src/i18n.ts, so learner/ui-strings.json translates both.

import { applyOverrides, matchesLanguage } from "../../dashboard/src/overrides.js";

// The subset of dashboard/src/i18n.ts this screen uses, plus `quit` and `live` (terminal only).
const en = {
  levels: ["Apprentice", "Journeyman", "Master"],
  noTarget: "no target role yet",
  toLevel1: (n) => `${n} more module${n === 1 ? "" : "s"} to Journeyman`,
  toLevel2: (n) => `${n} more module${n === 1 ? "" : "s"} and the capstone to Master`,
  capstoneLeft: "Finish the capstone to reach Master",
  topLevel: "You're at the top level",
  next: "Next step",
  inYourAgent: "In your agent, type",
  naRole: ["Choose your target role", "Your profile is ready. Next, see which roles fit you."],
  naPlan: ["Build your curriculum", (t) => `No curriculum for ${t} yet.`],
  naDone: ["Curriculum complete", "Refresh the market data to see what changed."],
  naStart: ["Start the next module", "No module is active yet."],
  stageWhat: {
    lesson: "Read the lesson and run any examples.",
    quiz: "Your quiz is waiting.",
    review: "A review of the topics you missed is waiting.",
    assignment: "Finish the assignment in work/ and submit it.",
    evaluation: "Your assignment is being evaluated.",
  },
  progress: "Progress",
  modulesDone: (d, t) => `${d} of ${t} modules completed`,
  modulesHelped: (h) => `, ${h} with help`,
  time: "Study time",
  hoursUnit: "h",
  quizAvg: "Quiz average",
  asgAvg: "Assignment average",
  curriculum: "Curriculum",
  noCurriculum: "No curriculum yet.",
  other: "Other",
  weak: "Due for review",
  correctReps: (c) => `${c} of 2 correct reviews`,
  activity: "Recent activity",
  stageNames: { lesson: "Lesson", quiz: "Quiz", review: "Review", assignment: "Assignment", evaluation: "Evaluation", done: "Done" },
  withHelp: "Completed with help",
  passedAfterReview: "Passed after review",
  quizShort: (n) => `Quiz ${n}%`,
  assignmentShort: (n) => `Assignment ${n}`,
  phaseMeta: (d, t, h) => `${d}/${t} · ${h} h`,
  pct: (n) => `${n}%`,
  quit: "q quit",
  live: "updates when learner/state.json changes",
};

const tr = {
  ...en,
  levels: ["Çırak", "Kalfa", "Usta"],
  noTarget: "hedef unvan seçilmedi",
  toLevel1: (n) => `Kalfa seviyesine ${n} modül kaldı`,
  toLevel2: (n) => `Usta seviyesine ${n} modül ve bitirme projesi kaldı`,
  capstoneLeft: "Usta seviyesi için bitirme projesini tamamla",
  topLevel: "En üst seviyedesin",
  next: "Sıradaki adım",
  inYourAgent: "Agent'ına şunu yaz",
  naRole: ["Hedef unvanını seç", "Profilin hazır. Sıradaki adım sana uyan unvanları görmek."],
  naPlan: ["Müfredatını kur", (t) => `${t} için henüz müfredat yok.`],
  naDone: ["Müfredat tamamlandı", "Neyin değiştiğini görmek için piyasa verisini güncelle."],
  naStart: ["Sıradaki modüle başla", "Henüz aktif modül yok."],
  stageWhat: {
    lesson: "Dersi oku, varsa örnekleri çalıştır.",
    quiz: "Quiz seni bekliyor.",
    review: "Kaçırdığın konuların pekiştirmesi seni bekliyor.",
    assignment: "Ödevi work/ klasöründe tamamla ve teslim et.",
    evaluation: "Ödevin değerlendiriliyor.",
  },
  progress: "İlerleme",
  modulesDone: (d, t) => `${t} modülden ${d} tanesi tamamlandı`,
  modulesHelped: (h) => `, ${h} tanesi yardımla`,
  time: "Çalışma süresi",
  hoursUnit: "sa",
  quizAvg: "Quiz ortalaması",
  asgAvg: "Ödev ortalaması",
  curriculum: "Müfredat",
  noCurriculum: "Henüz müfredat yok.",
  other: "Diğer",
  weak: "Tekrar bekleyenler",
  correctReps: (c) => `2 doğru tekrardan ${c} tanesi yapıldı`,
  activity: "Son etkinlik",
  stageNames: { lesson: "Ders", quiz: "Quiz", review: "Pekiştirme", assignment: "Ödev", evaluation: "Değerlendirme", done: "Bitti" },
  withHelp: "Yardımla tamamlandı",
  passedAfterReview: "Tekrarla geçti",
  quizShort: (n) => `Quiz %${n}`,
  assignmentShort: (n) => `Ödev ${n}`,
  phaseMeta: (d, t, h) => `${d}/${t} · ${h} sa`,
  pct: (n) => `%${n}`,
  quit: "q çıkış",
  live: "learner/state.json değiştikçe güncellenir",
};

/** Strings for the learner's language: built-in en/tr, or English with learner/ui-strings.json merged in. */
export function stringsFor(lang, file) {
  const base = String(lang ?? "en").slice(0, 2).toLowerCase() === "tr" ? tr : en;
  if (!lang || !matchesLanguage(file, lang)) return base;
  let tag = "en";
  try {
    tag = Intl.getCanonicalLocales(lang)[0];
  } catch {}
  return applyOverrides(base, clean(file), tag);
}

// Terminal control characters (C0, DEL, C1: ESC starts cursor moves, OSC clipboard writes…) from
// state.json or ui-strings.json would be run by the terminal. Strip them before adding our own styles.
const CONTROL = /[\x00-\x1f\x7f-\x9f]/g;
/** A copy of parsed JSON with control characters removed from every string. */
export function clean(v) {
  if (typeof v === "string") return v.replace(CONTROL, "");
  if (Array.isArray(v)) return v.map(clean);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]));
  return v;
}

/** The web dashboard's numbers (dashboard/src/lib.ts → progress). */
export function progress(state) {
  const modules = state.curriculum?.modules ?? [];
  const total = modules.length;
  const done = modules.filter((m) => m.status === "completed");
  const helped = modules.filter((m) => m.status === "assisted");
  const active = modules.find((m) => m.status === "active") ?? null;
  const pct = total ? Math.round((done.length / total) * 100) : 0;
  const hours = (ms) => ms.reduce((a, m) => a + (Number(m.est_hours) || 0), 0);
  const avg = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
  const scores = (k) => modules.map((m) => m.score?.[k]).filter((x) => typeof x === "number");
  const capstoneDone = modules.some((m) => m.type === "capstone" && m.status === "completed");
  return {
    modules, total, done, helped, active, pct,
    hoursTotal: hours(modules), hoursDone: hours([...done, ...helped]),
    quizAvg: avg(scores("quiz")), assignAvg: avg(scores("assignment")),
    levelIdx: pct >= 80 && capstoneDone ? 2 : pct >= 35 ? 1 : 0,
  };
}

function nextLevelHint(t, p) {
  if (!p.total) return "";
  if (p.levelIdx === 0) return t.toLevel1(Math.ceil(p.total * 0.35) - p.done.length);
  if (p.levelIdx === 1) {
    const need = Math.max(0, Math.ceil(p.total * 0.8) - p.done.length);
    return need > 0 ? t.toLevel2(need) : t.capstoneLeft;
  }
  return t.topLevel;
}

function nextAction(t, state, p) {
  if (!state.target_role) return { title: t.naRole[0], cmd: "/respec role", text: t.naRole[1], module: null };
  if (!p.total) return { title: t.naPlan[0], cmd: "/respec plan", text: t.naPlan[1](state.target_role.title), module: null };
  if (!p.active) {
    if (p.done.length + p.helped.length === p.total) return { title: t.naDone[0], cmd: "/respec update-trends", text: t.naDone[1], module: null };
    return { title: t.naStart[0], cmd: "/respec next", text: t.naStart[1], module: null };
  }
  const m = p.active;
  return { title: `${m.id} · ${m.title}`, cmd: m.stage === "assignment" ? "/respec submit" : "/respec next", text: t.stageWhat[m.stage ?? ""] ?? "", module: m };
}

function resultOf(t, m) {
  if (m.status !== "completed" && m.status !== "assisted") return null;
  const q = m.score?.quiz, a = m.score?.assignment;
  const afterReview = typeof q === "number" && q < 80;
  const parts = [];
  if (m.status === "assisted") parts.push(t.withHelp);
  else if (afterReview) parts.push(t.passedAfterReview);
  else if (typeof q === "number") parts.push(t.quizShort(q));
  if (typeof a === "number") parts.push(t.assignmentShort(a));
  return { text: parts.join(" · "), tone: m.status === "assisted" || afterReview ? "warn" : "ok" };
}

// Colors as SGR codes; with color off every style is the identity, so the text reads the same.
const SGR = { bold: 1, dim: 2, accent: 34, ok: 32, warn: 33 };
const styler = (color) => Object.fromEntries(Object.entries(SGR).map(([k, c]) => [k, (s) => (color ? `\x1b[${c}m${s}\x1b[0m` : s)]));

const ANSI = /\x1b\[[0-9;]*m/g;
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
// shortcut: East Asian Wide/Fullwidth by the main blocks, not the full Unicode table; good enough
// for CJK titles and emoji. Upgrade to a generated table if a script renders misaligned.
const WIDE = /[\u1100-\u115f\u2e80-\u303e\u3041-\u33ff\u3400-\u4dbf\u4e00-\u9fff\ua000-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6\u{1f300}-\u{1f64f}\u{1f900}-\u{1f9ff}\u{20000}-\u{3fffd}]|\p{Emoji_Presentation}|\ufe0f/u;
const ZERO = /^[\p{M}\u200b-\u200f\u2060\ufe00-\ufe0e]*$/u;
/** Terminal columns of one grapheme cluster: 0 for combining marks alone, 2 for wide characters and emoji. */
const columns = (g) => (ZERO.test(g) ? 0 : WIDE.test(g) ? 2 : 1);

/** Terminal columns a string takes, ignoring color codes. */
export const visibleLength = (s) => {
  let n = 0;
  for (const { segment } of graphemes.segment(s.replace(ANSI, ""))) n += columns(segment);
  return n;
};

/** Cuts a line to `width` terminal columns, keeping color codes intact and never splitting a character. */
function fit(s, width) {
  if (visibleLength(s) <= width) return s;
  let out = "", n = 0;
  for (const part of s.split(/(\x1b\[[0-9;]*m)/)) {
    if (/^\x1b\[[0-9;]*m$/.test(part)) {
      out += part;
      continue;
    }
    for (const { segment } of graphemes.segment(part)) {
      const cw = columns(segment);
      if (n + cw > width - 1) return out + "…" + (out.includes("\x1b[") ? "\x1b[0m" : "");
      out += segment;
      n += cw;
    }
  }
  return out;
}

const bar = (value, max, size) => {
  const full = max ? Math.round((Math.min(value, max) / max) * size) : 0;
  return "█".repeat(full) + "░".repeat(size - full);
};

const STATUS_ICON = { completed: "✓", assisted: "✓", active: "▶", locked: "·" };

/**
 * The whole screen as lines of text. `lines.head` is how many lines (up to the next step's command)
 * must stay on screen; `lines.foot` how many at the end (the key hints in live mode).
 * @param {object} state parsed learner/state.json
 * @param {{ width?: number, color?: boolean, strings?: object, live?: boolean }} opts
 * @returns {string[] & { head: number, foot: number }}
 */
export function render(state, { width = 80, color = false, strings = en, live = false } = {}) {
  state = clean(state);
  const t = strings;
  const c = styler(color);
  const w = Math.max(40, width);
  const p = progress(state);
  const na = nextAction(t, state, p);
  const lines = [];
  const add = (s = "") => lines.push(fit(s, w));
  // Left text, right text flush right; a long left side is cut so the right side stays visible.
  const split = (left, right) => {
    const room = w - visibleLength(right) - 2;
    if (visibleLength(left) > room) left = room >= 20 ? fit(left, room) : left;
    const gap = w - visibleLength(left) - visibleLength(right);
    return gap >= 2 ? left + " ".repeat(gap) + right : left;
  };
  const rule = () => add(c.dim("─".repeat(w)));

  const who = [state.learner?.current_role, state.target_role?.title ?? t.noTarget].filter(Boolean).join(" → ");
  add(split(`${c.bold(c.accent("Respec"))}  ${who}`, c.bold(t.levels[p.levelIdx])));
  const hint = nextLevelHint(t, p);
  if (hint) add(split("", c.dim(hint)));
  rule();

  add(c.dim(t.next));
  add(c.bold(na.title));
  if (na.module) {
    const steps = na.module.type === "theory" ? ["lesson", "quiz"] : ["lesson", "quiz", "assignment", "evaluation"];
    const cur = na.module.stage === "review" ? "quiz" : na.module.stage;
    const idx = steps.indexOf(cur ?? "");
    add(steps.map((s, i) => (i < idx ? `● ${t.stageNames[s]}` : i === idx ? c.accent(c.bold(`◉ ${t.stageNames[na.module.stage === "review" ? "review" : s]}`)) : c.dim(`○ ${t.stageNames[s]}`))).join("   "));
  }
  if (na.text) add(na.text);
  add(`${t.inYourAgent} ${c.accent(na.cmd)}`);
  const head = lines.length;

  if (p.total) {
    add();
    const label = (s) => s.padEnd(Math.max(t.progress.length, t.time.length) + 2);
    const size = Math.min(24, Math.max(10, w - 50));
    const start = `${label(t.progress)}${c.accent(bar(p.done.length, p.total, size))}  ${c.bold(t.pct(p.pct))}  `;
    const detail = t.modulesDone(p.done.length, p.total) + (p.helped.length ? t.modulesHelped(p.helped.length) : "");
    add(start + c.dim(visibleLength(start + detail) <= w ? detail : `${p.done.length}/${p.total}`));
    add(`${label(t.time)}${c.accent(bar(p.hoursDone, p.hoursTotal, size))}  ${c.bold(`${p.hoursDone} / ${p.hoursTotal} ${t.hoursUnit}`)}`);
    add(`${t.quizAvg}: ${c.bold(p.quizAvg == null ? "–" : t.pct(p.quizAvg))}    ${t.asgAvg}: ${c.bold(p.assignAvg == null ? "–" : String(p.assignAvg))}`);
  }

  add();
  add(c.bold(t.curriculum));
  const phases = state.curriculum?.phases ?? [];
  const ids = phases.map((ph) => ph.id);
  const groups = [...phases.map((ph) => ({ title: ph.title, modules: p.modules.filter((m) => m.phase === ph.id) })), { title: t.other, modules: p.modules.filter((m) => !ids.includes(m.phase)) }].filter((g) => g.modules.length);
  if (!groups.length) add(c.dim(t.noCurriculum));
  for (const g of groups) {
    const done = g.modules.filter((m) => m.status === "completed" || m.status === "assisted").length;
    const hours = g.modules.reduce((a, m) => a + (Number(m.est_hours) || 0), 0);
    add(split(g.title, c.dim(t.phaseMeta(done, g.modules.length, hours))));
    // Like the web page: a phase opens once it has started.
    if (g.modules.every((m) => m.status === "locked")) continue;
    for (const m of g.modules) {
      const r = resultOf(t, m);
      const icon = m.status === "active" ? c.accent(STATUS_ICON.active) : m.status === "locked" ? c.dim(STATUS_ICON.locked) : c[m.status === "assisted" ? "warn" : "ok"](STATUS_ICON[m.status] ?? " ");
      const right = r ? c[r.tone](r.text) : m.status === "active" ? c.accent(t.stageNames[m.stage] ?? "") : "";
      const title = m.status === "locked" ? c.dim(m.title) : m.status === "active" ? c.bold(m.title) : m.title;
      add(split(`  ${icon} ${c.dim(m.id)}  ${title}`, right));
    }
  }

  if (state.weak_points?.length) {
    add();
    add(c.bold(t.weak));
    for (const wp of state.weak_points) {
      add(`  ${wp.concept}`);
      add(`    ${c.dim(`${wp.module} · ${t.correctReps(wp.correct_count ?? 0)}`)}`);
    }
  }
  if (state.history?.length) {
    add();
    add(c.bold(t.activity));
    for (const h of state.history.slice(-3).reverse()) add(split(`  ${h.event}`, c.dim(h.date ?? "")));
  }
  if (live) {
    rule();
    add(c.dim(`${t.quit} · ↑↓ · ${t.live}`));
  }
  return Object.assign(lines, { head, foot: live ? 2 : 0 });
}

/**
 * The lines that fit in `rows`: the head and foot stay, the middle scrolls by `offset`.
 * @returns {{ lines: string[], offset: number, maxOffset: number }} offset clamped to what can scroll
 */
export function viewport(lines, rows, offset = 0) {
  const { head = 0, foot = 0 } = lines;
  if (lines.length <= rows) return { lines: [...lines], offset: 0, maxOffset: 0 };
  // A terminal too short for head and foot shows the top.
  if (rows < head + foot + 1) return { lines: lines.slice(0, Math.max(rows, 0)), offset: 0, maxOffset: 0 };
  const body = lines.slice(head, lines.length - foot);
  const room = rows - head - foot;
  const maxOffset = body.length - room;
  const o = Math.min(Math.max(offset, 0), maxOffset);
  return { lines: [...lines.slice(0, head), ...body.slice(o, o + room), ...lines.slice(lines.length - foot)], offset: o, maxOffset };
}
