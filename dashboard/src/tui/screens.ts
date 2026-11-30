// What each screen shows, as lines. Pure: state and files in, lines out, so tests can check them.
import type { EvaluationFile, Module, QuizFile, State } from "../types";
import type { Strings } from "../i18n";
import { nextAction, nextLevelHint, progress, stagesFor } from "../lib";
import { C, bar, blank, code, line, markdown, wrap, type Line, type Seg } from "./lines";
import { label, moduleFile, moduleFiles, moduleJson } from "./data";

export const FILTERS = ["all", "active", "done", "locked"] as const;
export type Filter = (typeof FILTERS)[number];
export const SUBTABS = ["lesson", "quiz", "assignment", "evaluation", "files"] as const;
export type SubTab = (typeof SUBTABS)[number];

const ICON: Record<string, string> = { completed: "✓", assisted: "✓", active: "▶", locked: "·" };
export const statusSeg = (m: Module): Seg => ({
  text: ICON[m.status] ?? " ",
  color: m.status === "active" ? C.accent : m.status === "assisted" ? C.warn : m.status === "completed" ? C.ok : undefined,
  dim: m.status === "locked",
});

/** The result column of a module row, as on the web overview (dashboard/src/pages/Overview.tsx). */
export function resultOf(t: Strings, m: Module): Seg | null {
  if (m.status === "active") return { text: t.stageNames[m.stage ?? ""] ?? "", color: C.accent };
  if (m.status === "assisted") return { text: t.withHelp, color: C.warn };
  if (m.status !== "completed") return null;
  const q = m.score?.quiz;
  const a = m.score?.assignment;
  const quiz = typeof q === "number" ? (q < 80 ? t.passedAfterReview : t.quizShort(q)) : null;
  const text = [quiz, typeof a === "number" ? t.assignmentShort(a) : null].filter(Boolean).join(" · ");
  return text ? { text, dim: true } : null;
}

export function stepper(t: Strings, m: Module): Line {
  const steps = stagesFor(m);
  const cur = m.stage === "review" ? "quiz" : m.stage;
  const idx = cur === "done" ? steps.length : steps.indexOf(cur ?? "");
  const segs: Seg[] = [];
  steps.forEach((s, i) => {
    if (i) segs.push({ text: "   " });
    const name = i === idx && m.stage === "review" ? `${t.stageNames.quiz} · ${t.stageNames.review}` : t.stageNames[s];
    segs.push(i < idx ? { text: `● ${name}` } : i === idx ? { text: `◉ ${name}`, color: C.accent, bold: true } : { text: `○ ${name}`, dim: true });
  });
  return { left: segs };
}

export function header(t: Strings, state: State): Line {
  const p = progress(state);
  const who = [state.learner?.current_role, state.target_role?.title ?? t.noTarget].filter(Boolean).join(" → ");
  return { left: [{ text: "Respec", bold: true, color: C.accent }, { text: `  ${who}` }], right: [{ text: t.levels[p.levelIdx], bold: true }] };
}

export function overview(t: Strings, state: State, width: number): Line[] {
  const p = progress(state);
  const na = nextAction(t, state, p);
  const out: Line[] = [line({ text: t.next, dim: true }), ...wrap(na.title, width, { bold: true })];
  if (na.module) out.push(stepper(t, na.module));
  if (na.text) out.push(...wrap(na.text, width));
  out.push(line(`${t.inYourAgent} `, { text: na.cmd, color: C.accent, bold: true }));
  if (p.total) {
    const label = (s: string) => s.padEnd(Math.max(t.progress.length, t.time.length) + 2);
    const size = Math.min(24, Math.max(10, width - 50));
    const detail = t.modulesDone(p.done.length, p.total) + (p.helped.length ? t.modulesHelped(p.helped.length) : "");
    out.push(
      blank(),
      line(label(t.progress), { text: bar(p.done.length, p.total, size), color: C.accent }, { text: `  ${t.pct(p.pct)}  `, bold: true }, { text: detail, dim: true }),
      line(label(t.time), { text: bar(p.hoursDone, p.hoursTotal, size), color: C.accent }, { text: `  ${p.hoursDone} / ${p.hoursTotal} ${t.hoursUnit}`, bold: true }),
      line(`${t.quizAvg}: `, { text: p.quizAvg == null ? "–" : t.pct(p.quizAvg), bold: true }, `    ${t.asgAvg}: `, { text: p.assignAvg == null ? "–" : String(p.assignAvg), bold: true }),
    );
  }
  const hint = nextLevelHint(t, p);
  if (hint) out.push(blank(), line({ text: `${t.level}: `, dim: true }, { text: t.levels[p.levelIdx], bold: true }, { text: ` · ${hint}`, dim: true }));
  return out;
}

const matches = (m: Module, f: Filter, q: string) =>
  (f === "all" || (f === "active" && m.status === "active") || (f === "done" && (m.status === "completed" || m.status === "assisted")) || (f === "locked" && m.status === "locked")) &&
  (!q || `${m.id} ${m.title} ${(m.skills ?? []).join(" ")}`.toLocaleLowerCase().includes(q.toLocaleLowerCase()));

/** Every module by phase; module rows carry the module id as their key. */
export function curriculum(t: Strings, state: State, filter: Filter = "all", query = ""): Line[] {
  const modules = state.curriculum?.modules ?? [];
  const phases = state.curriculum?.phases ?? [];
  const ids = phases.map((ph) => ph.id);
  const groups = [...phases.map((ph) => ({ title: ph.title, all: modules.filter((m) => m.phase === ph.id) })), { title: t.other, all: modules.filter((m) => !ids.includes(m.phase)) }];
  const out: Line[] = [];
  if (!modules.length) return [line({ text: t.noCurriculum, dim: true })];
  for (const g of groups) {
    const shown = g.all.filter((m) => matches(m, filter, query));
    if (!shown.length) continue;
    const done = g.all.filter((m) => m.status === "completed" || m.status === "assisted").length;
    const hours = g.all.reduce((a, m) => a + (Number(m.est_hours) || 0), 0);
    if (out.length) out.push(blank());
    out.push({ left: [{ text: g.title, bold: true }], right: [{ text: t.phaseMeta(done, g.all.length, hours), dim: true }] });
    for (const m of shown) {
      const r = resultOf(t, m);
      out.push({
        key: m.id,
        left: [statusSeg(m), { text: ` ${m.id}  `, dim: true }, { text: m.title, dim: m.status === "locked", bold: m.status === "active" }],
        right: r ? [r] : undefined,
      });
    }
  }
  return out.length ? out : [line({ text: t.tui.noMatch, dim: true })];
}

export function reviews(t: Strings, state: State): Line[] {
  const wp = state.weak_points ?? [];
  if (!wp.length) return [line({ text: t.weakNone, dim: true })];
  return wp.map((w) => ({ key: w.module, left: [{ text: w.concept }], right: [{ text: `${w.module} · ${t.correctReps(w.correct_count ?? 0)}`, dim: true }] }));
}

export function activity(t: Strings, state: State): Line[] {
  const h = state.history ?? [];
  if (!h.length) return [line({ text: t.activityNone, dim: true })];
  return [...h].reverse().map((e) => ({ left: [{ text: e.event }], right: [{ text: e.date ?? "", dim: true }] }));
}

// ---------- module ----------

export type ModuleView = { module: Module; files: string[]; tabs: SubTab[]; initial: SubTab };

export function moduleView(learnerDir: string, state: State, id: string): ModuleView | null {
  const module = state.curriculum?.modules?.find((m) => m.id === id);
  if (!module) return null;
  const files = moduleFiles(learnerDir, id);
  const has = (f: string) => files.includes(f);
  const available: Record<SubTab, boolean> = {
    lesson: true,
    quiz: has("quiz.json") || has("quiz.md"),
    assignment: has("assignment.md"),
    evaluation: has("evaluation.json") || has("evaluation.md"),
    files: files.length > 0,
  };
  const tabs = module.status === "locked" ? (["lesson"] as SubTab[]) : SUBTABS.filter((k) => available[k]);
  // As on the web module page: open where the learner is.
  const s = module.stage;
  const initial: SubTab =
    module.status === "active"
      ? s === "quiz" && available.quiz
        ? "quiz"
        : (s === "assignment" || s === "evaluation") && available.assignment
          ? "assignment"
          : "lesson"
      : ((["evaluation", "assignment", "quiz", "lesson"] as SubTab[]).find((k) => available[k]) ?? "lesson");
  return { module, files, tabs, initial };
}

/** The file `e` opens on a tab, relative to the module folder. */
export function tabFile(v: ModuleView, tab: SubTab): string | null {
  const pick = (...names: string[]) => names.find((n) => v.files.includes(n)) ?? null;
  if (tab === "lesson") return pick("lesson.md");
  if (tab === "quiz") return pick("quiz.md", "quiz.json");
  if (tab === "assignment") return pick("assignment.md");
  if (tab === "evaluation") return pick("evaluation.md", "evaluation.json");
  return null;
}

function plan(t: Strings, m: Module, width: number): Line[] {
  const out: Line[] = [];
  const list = (title: string, items: string[]) => {
    if (!items.length) return;
    out.push(blank(), line({ text: title, bold: true }));
    for (const i of items) out.push(...wrap(i, width, {}, "• "));
  };
  list(t.objectives, m.objectives ?? []);
  if (m.why) out.push(blank(), line({ text: t.why, bold: true }), ...wrap(m.why, width));
  list(t.resources, (m.resources ?? []).map((r) => `${r.title} (${r.url})`));
  return out;
}

const empty = (text: string, cmd?: string): Line[] => [line({ text, dim: true }, ...(cmd ? [{ text: ` ${cmd}`, color: C.accent }] : []))];

export function moduleBody(t: Strings, learnerDir: string, v: ModuleView, tab: SubTab, width: number, lang: string): Line[] {
  const { module: m } = v;
  const id = m.id;
  const text = (f: string) => (v.files.includes(f) ? moduleFile(learnerDir, id, f).text : null);
  const fmt = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const date = (d?: string) => {
    if (!d) return "";
    const x = new Date(d.length === 10 ? `${d}T00:00:00Z` : d);
    return isNaN(+x) ? d : fmt.format(x);
  };

  if (m.status === "locked") return [...wrap(t.lockedModule, width, { dim: true }), ...plan(t, m, width)];

  if (tab === "lesson") {
    const out: Line[] = m.status === "active" ? [stepper(t, m), blank()] : [];
    const lesson = text("lesson.md");
    if (!lesson) return [...out, ...empty(t.noLesson, "/respec next"), ...plan(t, m, width)];
    // The lesson's own "# title" repeats the module title above it.
    out.push(...markdown(lesson.replace(/^\s*#\s[^\n]*\n/, ""), width));
    if (v.files.includes("visual.html")) out.push(blank(), ...wrap(t.tui.visualHint, width, { color: C.accent }));
    const review = text("review.md");
    if (review) out.push(blank(), line({ text: t.reviewNotes, bold: true, color: C.accent }), ...markdown(review, width));
    return out;
  }

  if (tab === "quiz") {
    const quiz = v.files.includes("quiz.json") ? moduleJson<QuizFile>(learnerDir, id, "quiz.json") : null;
    if (!quiz?.attempts?.length) {
      const md = text("quiz.md");
      return md ? markdown(md, width) : empty(t.noQuiz);
    }
    const out: Line[] = [];
    for (const a of [...quiz.attempts].reverse()) {
      const right = a.questions.filter((q) => q.result === "correct").length;
      if (out.length) out.push(blank());
      out.push({
        left: [{ text: `${t.quizKind[a.kind] ?? a.kind} · ${date(a.date)}`, bold: true }],
        right: [{ text: t.pct(a.score), bold: true, color: a.score >= 80 ? C.ok : C.warn }, { text: ` · ${t.questionsRight(right, a.questions.length)}`, dim: true }],
      });
      a.questions.forEach((q, i) => {
        const mark = q.result === "correct" ? { text: "✓", color: C.ok } : q.result === "partial" ? { text: "◐", color: C.warn } : { text: "✕", color: C.bad };
        out.push(blank(), line({ text: `${i + 1}. ` }, { ...mark, bold: true }, { text: ` ${t.results[q.result] ?? q.result}`, bold: true }, ...(q.concept ? [{ text: ` · ${q.concept}`, dim: true }] : []), ...(q.from_weak_points ? [{ text: ` · ${t.fromWeak}`, dim: true }] : [])));
        out.push(...wrap(q.question, width, {}, "   "));
        if (q.answer) out.push(...wrap(`${t.yourAnswer}: ${q.answer}`, width, { dim: true }, "   "));
        if (q.explanation) out.push(...wrap(q.explanation, width, { italic: true }, "   "));
      });
    }
    return out;
  }

  if (tab === "assignment") {
    const a = text("assignment.md");
    if (!a) return empty(m.type === "theory" ? t.theoryNoAssignment : t.noAssignment);
    const out = markdown(a, width);
    const remedials = v.files.filter((f) => /^assignment-remedial-\d+\.md$/.test(f)).sort((x, y) => Number(x.match(/\d+/)![0]) - Number(y.match(/\d+/)![0]));
    for (const f of remedials) out.push(blank(), line({ text: t.remedial(f.match(/\d+/)![0]), bold: true, color: C.warn }), ...markdown(text(f) ?? "", width));
    return out;
  }

  if (tab === "evaluation") {
    const ev = v.files.includes("evaluation.json") ? moduleJson<EvaluationFile>(learnerDir, id, "evaluation.json") : null;
    if (!ev?.attempts?.length) {
      const md = text("evaluation.md");
      return md ? markdown(md, width) : empty(t.noEvaluation, "/respec submit");
    }
    const out: Line[] = [];
    for (const a of [...ev.attempts].reverse()) {
      if (out.length) out.push(blank(), line({ text: "─".repeat(Math.min(width, 40)), dim: true }), blank());
      out.push({ left: [{ text: date(a.date), bold: true }], right: [{ text: `${a.total}/100`, bold: true, color: a.passed ? C.ok : C.warn }, { text: ` · ${a.passed ? t.passed : t.notPassed}`, dim: true }] });
      if (a.task) out.push(...wrap(t.evaluatedTask(a.task), width, { dim: true }));
      out.push(blank());
      for (const r of a.rubric ?? []) {
        out.push({ left: [{ text: r.item, bold: true }], right: [{ text: `${bar(r.score, r.weight, 10)} `, color: C.accent }, { text: `${r.score}/${r.weight}` }] });
        if (r.comment) out.push(...wrap(r.comment, width, { dim: true }, "  "));
        for (const e of r.evidence ?? []) out.push(...wrap(`${e.file}${e.line ? `:${e.line}` : ""}${e.note ? ` · ${e.note}` : ""}`, width, { color: "cyan" }, "  → "));
      }
      const list = (title: string, items?: string[]) => {
        if (!items?.length) return;
        out.push(blank(), line({ text: title, bold: true }));
        for (const s of items) out.push(...wrap(s, width, {}, "• "));
      };
      list(t.strengths, a.strengths);
      list(t.gaps, a.gaps);
      if (a.defense?.length) {
        out.push(blank(), line({ text: t.defense, bold: true }));
        for (const d of a.defense) out.push(...wrap(d.question, width, { bold: true }, "• "), ...wrap(d.answer, width, {}, "  "));
      }
      if (a.next_step) out.push(blank(), ...wrap(`${t.nextStepEval}: ${a.next_step}`, width, { color: C.accent }));
    }
    return out;
  }

  // files: the list; `fileLines` shows one. The raw name stays the key; only the label is cleaned.
  return v.files.length
    ? v.files.map((f) => {
        const slash = f.lastIndexOf("/") + 1;
        return { key: f, left: [{ text: label(f.slice(0, slash)), dim: true }, { text: label(f.slice(slash)) }] };
      })
    : empty(t.noFiles);
}

export function fileLines(t: Strings, learnerDir: string, id: string, rel: string): Line[] {
  const f = moduleFile(learnerDir, id, rel);
  if (f.binary) return empty(t.binary);
  if (f.text == null) return empty(t.noFiles);
  return [...(f.truncated ? [line({ text: t.truncated, dim: true }), blank()] : []), ...code(f.text)];
}
