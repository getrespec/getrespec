import type { EvaluationFile, FileContent, FileEntry, Module, QuizFile, State, Usage } from "../types";
import { useT } from "../i18n";
import { useApi, fileUrl } from "../api";
import { langForFile, splitLesson, useDateFormat, visualSlot, type LessonSection } from "../lib";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Cmd, CodeView, Empty, Markdown, Meter, StatusMark, Stepper, slug, type Linker } from "../components/ui";
import { ModuleUsage } from "./Usage";

// Module detail, redesigned in the app first (respec-app, 2026-12-08) and ported back: one header
// (what the module is above the title, how it went below), tabs, a reading column and a rail with
// the lesson's contents and the module's plan. Files and LLM usage use the full width.

export type ModuleRoute = { id: string; tab?: string; file?: string; line?: number };

const TABS = ["lesson", "quiz", "assignment", "evaluation", "review", "files", "usage"] as const;
type Tab = (typeof TABS)[number];

function useText(path: string | null) {
  const r = useApi<FileContent>(path ? fileUrl(path) : null);
  return r.data?.content ?? null;
}
function useJson<T>(path: string | null, present: boolean): T | null {
  const text = useText(present ? path : null);
  if (!text) return null;
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

// The page shows a file's # title already; drop it from the Markdown.
const noTitle = (md: string) => md.replace(/^#\s.*\n/, "");

export function ModulePage({ state, route }: { state: State; route: ModuleRoute }) {
  const { t } = useT();
  const module = state.curriculum?.modules?.find((m) => m.id === route.id);
  const list = useApi<{ files: FileEntry[] }>(`/api/modules/${encodeURIComponent(route.id)}`);
  const usage = useApi<Usage>("/api/usage");
  const files = list.data?.files ?? [];
  const base = `modules/${route.id}/`;
  const has = (f: string) => files.some((x) => x.path === base + f);
  const remedials = files
    .map((f) => f.path.slice(base.length))
    .filter((f) => /^assignment-remedial-\d+\.md$/.test(f))
    .sort((a, b) => Number(a.match(/\d+/)![0]) - Number(b.match(/\d+/)![0]));

  const modules = state.curriculum?.modules ?? [];
  const linker: Linker = (text) => {
    const m = /^([\w.\-/]+?)(?::(\d+))?$/.exec(text.trim());
    if (!m) return null;
    if (/^m\d{2,}$/.test(m[1]) && !m[2]) return modules.some((x) => x.id === m[1]) && m[1] !== route.id ? `#/m/${m[1]}` : null;
    if (!files.some((f) => f.path === base + m[1])) return null;
    return `#/m/${route.id}/files?f=${encodeURIComponent(m[1])}${m[2] ? `&l=${m[2]}` : ""}`;
  };
  const idx = modules.findIndex((m) => m.id === route.id);
  const prev = idx > 0 ? modules[idx - 1] : null;
  const next = idx >= 0 && idx < modules.length - 1 ? modules[idx + 1] : null;

  const available: Record<Tab, boolean> = {
    lesson: has("lesson.md"),
    quiz: has("quiz.json") || has("quiz.md"),
    assignment: has("assignment.md"),
    evaluation: has("evaluation.json") || has("evaluation.md"),
    review: has("review.md"),
    files: files.length > 0,
    usage: Boolean(module && usage.data?.summary?.modules[module.id]),
  };
  const reviewing = module?.status === "active" && module.stage === "review" && available.review;
  const defaultTab = reviewing ? "review" : (["evaluation", "assignment", "quiz", "lesson"] as const).find((k) => {
    if (module?.status === "active") {
      const s = module.stage;
      if (s === "lesson" || s === "review") return k === "lesson";
      if (s === "quiz") return k === "quiz" ? available.quiz : k === "lesson";
      if (s === "assignment" || s === "evaluation") return k === "assignment";
    }
    return available[k];
  });
  const tab: Tab = (TABS as readonly string[]).includes(route.tab ?? "") ? (route.tab as Tab) : (defaultTab ?? "lesson");
  // The lesson feeds both the reading column and the contents rail.
  const lesson = useText(tab === "lesson" && available.lesson ? `${base}lesson.md` : null);
  const sections = useMemo(() => (lesson ? splitLesson(lesson) : []), [lesson]);

  if (!module) {
    return (
      <div className="card">
        <p>
          <a href="#/">← {t.back}</a>
        </p>
        <Empty>{route.id}?</Empty>
      </div>
    );
  }

  const locked = module.status === "locked";
  const wide = tab === "files" || tab === "usage";
  const toc = sections.filter((s) => s.title).map((s) => ({ id: s.id, title: s.title!, subs: subheads(s.id, s.body) }));

  return (
    <>
      <p className="crumb">
        <a href="#/">← {t.back}</a>
      </p>
      <header className="mod-head">
        {/* What the module is above the title; how it went below it. */}
        <p className="mod-eyebrow">
          <span className="mod-id">{module.id}</span>
          <span aria-hidden="true">·</span>
          <span>{t.types[module.type] ?? module.type}</span>
        </p>
        <h1 tabIndex={-1}>{module.title}</h1>
        <div className="mod-outcome">
          {/* An active module shows where the learner is; the stepper says "in progress" on its own. */}
          {module.status === "active" ? <Stepper module={module} /> : <StatusMark status={module.status} />}
          {typeof module.score?.quiz === "number" && <span>{t.quizShort(module.score.quiz)}</span>}
          {typeof module.score?.assignment === "number" && <span>{t.assignmentShort(module.score.assignment)}</span>}
        </div>
      </header>

      {!locked && (
        <nav className="tabs" aria-label={t.moduleSections}>
          {TABS.filter((k) => available[k] || k === "lesson" || k === tab).map((k) => (
            <a key={k} href={`#/m/${module.id}/${k}`} aria-current={tab === k ? "page" : undefined} className="tab">
              {t.tabs[k]}
            </a>
          ))}
        </nav>
      )}

      <div className={`mod-layout${locked || wide ? " mod-layout-full" : ""}`}>
        <div className="mod-content">
          {locked ? (
            <>
              <p className="locked-note">{t.lockedModule}</p>
              <Plan module={module} />
            </>
          ) : (
            <>
              {tab === "lesson" && <LessonTab module={module} hasLesson={available.lesson} lesson={lesson} sections={sections} toc={toc} hasVisual={has("visual.html")} linker={linker} />}
              {tab === "quiz" && <QuizTab module={module} hasJson={has("quiz.json")} hasMd={has("quiz.md")} />}
              {tab === "assignment" && <AssignmentTab module={module} has={available.assignment} remedials={remedials} linker={linker} />}
              {tab === "evaluation" && <EvaluationTab module={module} hasJson={has("evaluation.json")} hasMd={has("evaluation.md")} />}
              {tab === "review" && <ReviewTab module={module} has={available.review} linker={linker} />}
              {tab === "files" && <FilesTab module={module} files={files} selected={route.file} line={route.line} />}
              {tab === "usage" && <ModuleUsage usage={usage.data} moduleId={module.id} />}
            </>
          )}
        </div>
        {!locked && !wide && (
          // Focusable: the rail scrolls on its own, and may hold no links to reach it with Tab.
          <aside className="mod-rail" tabIndex={0} aria-label={t.aboutModule}>
            {tab === "lesson" && toc.length > 2 && <Toc entries={toc} />}
            <Plan module={module} />
          </aside>
        )}
      </div>

      {(prev || next) && (
        <nav className="pager" aria-label={`${t.prevModule}, ${t.nextModule}`}>
          {prev ? (
            <a className="pager-prev" href={`#/m/${prev.id}`}>
              <span className="sub">← {t.prevModule}</span>
              <span>
                <span className="mod-id">{prev.id}</span> {prev.title}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a className="pager-next" href={`#/m/${next.id}`}>
              <span className="sub">{t.nextModule} →</span>
              <span>
                <span className="mod-id">{next.id}</span> {next.title}
              </span>
            </a>
          )}
        </nav>
      )}
    </>
  );
}

function Plan({ module }: { module: Module }) {
  const { t } = useT();
  return (
    <div className="plan">
      {module.objectives?.length ? (
        <section aria-labelledby="plan-obj">
          <h2 id="plan-obj" className="rail-h">
            {t.objectives}
          </h2>
          <ul>
            {module.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {module.why && (
        <section aria-labelledby="plan-why">
          <h2 id="plan-why" className="rail-h">
            {t.why}
          </h2>
          <p>{module.why}</p>
        </section>
      )}
      {module.resources?.length ? (
        <section aria-labelledby="plan-res">
          <h2 id="plan-res" className="rail-h">
            {t.resources}
          </h2>
          <ul>
            {module.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer noopener">
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {module.est_hours ? <p className="muted">{t.estHours(module.est_hours)}</p> : null}
    </div>
  );
}

type TocEntry = { id: string; title: string; subs: { id: string; title: string }[] };

// Hash routing owns location.hash, so contents links scroll instead of following #fragments.
const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  el?.focus({ preventScroll: true });
};

// The lesson's contents, marking the section at the top of the viewport. In the rail on wide
// screens; folded above the lesson on narrow ones (mobile).
function Toc({ entries, mobile = false }: { entries: TocEntry[]; mobile?: boolean }) {
  const { t } = useT();
  const active = useActiveSection(entries.flatMap((s) => [s.id, ...s.subs.map((h) => h.id)]));
  const activeSec = entries.find((s) => s.id === active || s.subs.some((h) => h.id === active))?.id;
  const link = (id: string, title: string, parent = false) => (
    <a href={`#${id}`} onClick={go(id)} aria-current={active === id ? "true" : undefined} className={parent && activeSec === id && active !== id ? "in" : undefined}>
      {title}
    </a>
  );
  const list = (
    <ol>
      {entries.map((s) => (
        <li key={s.id}>
          {link(s.id, s.title, true)}
          {s.subs.length > 0 && (
            <ol>
              {s.subs.map((h) => (
                <li key={h.id}>{link(h.id, h.title)}</li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  );
  if (mobile)
    return (
      <details className="toc-mobile">
        <summary>{t.inThisLesson}</summary>
        <nav aria-label={t.inThisLesson}>{list}</nav>
      </details>
    );
  return (
    <nav className="toc" aria-labelledby="toc-h">
      <h2 id="toc-h" className="rail-h">
        {t.inThisLesson}
      </h2>
      {list}
    </nav>
  );
}

function LessonTab({ module, hasLesson, lesson, sections, toc, hasVisual, linker }: { module: Module; hasLesson: boolean; lesson: string | null; sections: LessonSection[]; toc: TocEntry[]; hasVisual: boolean; linker: Linker }) {
  const { t } = useT();
  if (!hasLesson)
    return (
      <Empty>
        {t.noLesson} <Cmd>/respec next</Cmd>
      </Empty>
    );
  if (!lesson) return <p className="muted">{t.loading}</p>;
  const slot = hasVisual ? visualSlot(sections) : -1;
  return (
    <>
      {toc.length > 2 && <Toc entries={toc} mobile />}
      <article className="lesson" aria-label={t.tabs.lesson}>
        {sections.map((sec, i) => (
          <Fragment key={sec.id}>
            {i === slot && <Visual module={module} />}
            <section id={sec.id} tabIndex={-1} aria-labelledby={sec.title ? `${sec.id}-h` : undefined} className={`ls${sec.kind ? ` ls-${sec.kind}` : ""}`}>
              {sec.title && <h2 id={`${sec.id}-h`}>{sec.title}</h2>}
              {/* The heading is rendered above; the section body keeps its ## line from splitLesson. */}
              <Markdown kind={sec.kind} idPrefix={sec.id} linker={linker}>
                {sec.title ? sec.body.replace(/^##[^\n]*\n/, "") : sec.body}
              </Markdown>
            </section>
          </Fragment>
        ))}
        {slot === sections.length && <Visual module={module} />}
      </article>
    </>
  );
}

function ReviewTab({ module, has, linker }: { module: Module; has: boolean; linker: Linker }) {
  const { t } = useT();
  const review = useText(has ? `modules/${module.id}/review.md` : null);
  if (!has) return <Empty>{t.noLesson}</Empty>;
  return (
    <article className="lesson" aria-label={t.tabs.review}>
      {review ? <Markdown linker={linker}>{noTitle(review)}</Markdown> : <p className="muted">{t.loading}</p>}
    </article>
  );
}

// The ### headings of a lesson section, with the ids Markdown gives them (idPrefix), skipping code fences.
function subheads(secId: string, body: string) {
  const out: { id: string; title: string }[] = [];
  let fence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const m = !fence && /^###\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) out.push({ id: `${secId}--${slug(m[1].replace(/[`*]/g, ""))}`, title: m[1].replace(/[`*]/g, "") });
  }
  return out;
}

// Which section or subsection is at the top of the viewport (below the sticky header).
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");
  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (!list.length) return;
    const onScroll = () => {
      let cur: string | null = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [key]);
  return active;
}

// The lesson's visual.html, sized to its content. The server adds a small script to sandboxed HTML
// files that reports the page height; anything else from the frame is ignored.
function Visual({ module }: { module: Module }) {
  const { t } = useT();
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(520);
  const src = `/files/modules/${encodeURIComponent(module.id)}/visual.html`;
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow) return;
      const h = Number((e.data as { respecHeight?: unknown })?.respecHeight);
      if (Number.isFinite(h) && h > 0) setHeight(Math.min(Math.max(Math.ceil(h) + 4, 160), 2400));
    };
    addEventListener("message", on);
    return () => removeEventListener("message", on);
  }, []);
  return (
    <section className="visual" aria-labelledby={`visual-h-${module.id}`}>
      <div className="visual-head">
        <h2 id={`visual-h-${module.id}`} className="card-h">
          {t.visual}
        </h2>
        <a href={src} target="_blank" rel="noreferrer">
          {t.openVisual}
        </a>
      </div>
      <iframe ref={ref} title={t.visual} src={src} sandbox="allow-scripts" style={{ height }} />
    </section>
  );
}

function QuizTab({ module, hasJson, hasMd }: { module: Module; hasJson: boolean; hasMd: boolean }) {
  const { t, lang } = useT();
  const fmt = useDateFormat(lang);
  const quiz = useJson<QuizFile>(`modules/${module.id}/quiz.json`, hasJson);
  const md = useText(!hasJson && hasMd ? `modules/${module.id}/quiz.md` : null);
  if (!hasJson && !hasMd) return <Empty>{t.noQuiz}</Empty>;
  if (!quiz) return md ? <Markdown>{md}</Markdown> : <p className="muted">{t.loading}</p>;
  return (
    <>
      {[...quiz.attempts].reverse().map((a, ai) => {
        const right = a.questions.filter((q) => q.result === "correct").length;
        return (
          <section key={ai} className="attempt" aria-labelledby={`quiz-${ai}`}>
            <div className="attempt-head">
              <h2 id={`quiz-${ai}`}>
                {t.quizKind[a.kind] ?? a.kind} <span className="muted">· {fmt(a.date)}</span>
              </h2>
              <p className={`score-badge ${a.score >= 80 ? "ok" : "low"}`}>
                {t.pct(a.score)} <span className="muted">· {t.questionsRight(right, a.questions.length)}</span>
              </p>
            </div>
            <ol className="questions">
              {a.questions.map((q) => (
                <li key={q.id} className={`q q-${q.result}`}>
                  <p className="q-result">
                    <span className="q-icon" aria-hidden="true">
                      {q.result === "correct" ? "✓" : q.result === "partial" ? "◐" : "✕"}
                    </span>
                    {t.results[q.result]}
                    {q.concept && <span className="chip">{q.concept}</span>}
                    {q.from_weak_points && <span className="chip chip-weak">{t.fromWeak}</span>}
                  </p>
                  <p className="q-text">{q.question}</p>
                  {q.answer && (
                    <p className="q-answer">
                      <span className="muted">{t.yourAnswer}: </span>
                      {q.answer}
                    </p>
                  )}
                  {q.explanation && <p className="q-expl">{q.explanation}</p>}
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </>
  );
}

function AssignmentTab({ module, has, remedials, linker }: { module: Module; has: boolean; remedials: string[]; linker: Linker }) {
  const { t } = useT();
  const text = useText(has ? `modules/${module.id}/assignment.md` : null);
  if (!has) return <Empty>{module.type === "theory" ? t.theoryNoAssignment : t.noAssignment}</Empty>;
  return (
    <>
      <article className="lesson">{text ? <Markdown linker={linker}>{noTitle(text)}</Markdown> : <p className="muted">{t.loading}</p>}</article>
      {remedials.map((f) => (
        <Remedial key={f} path={`modules/${module.id}/${f}`} n={f.match(/\d+/)![0]} linker={linker} />
      ))}
    </>
  );
}

function Remedial({ path, n, linker }: { path: string; n: string; linker: Linker }) {
  const { t } = useT();
  const text = useText(path);
  return (
    <section className="remedial" aria-labelledby={`rem-${n}`}>
      <h2 id={`rem-${n}`}>{t.remedial(n)}</h2>
      {text && <Markdown linker={linker}>{noTitle(text)}</Markdown>}
    </section>
  );
}

function EvaluationTab({ module, hasJson, hasMd }: { module: Module; hasJson: boolean; hasMd: boolean }) {
  const { t, lang } = useT();
  const fmt = useDateFormat(lang);
  const ev = useJson<EvaluationFile>(`modules/${module.id}/evaluation.json`, hasJson);
  const md = useText(!hasJson && hasMd ? `modules/${module.id}/evaluation.md` : null);
  if (!hasJson && !hasMd)
    return (
      <Empty>
        {t.noEvaluation} <Cmd>/respec submit</Cmd>
      </Empty>
    );
  if (!ev) return md ? <Markdown>{md}</Markdown> : <p className="muted">{t.loading}</p>;
  return (
    <>
      {[...ev.attempts].reverse().map((a, i) => (
        <section key={i} className="attempt" aria-labelledby={`ev-${i}`}>
          <div className="attempt-head">
            <div>
              <h2 id={`ev-${i}`}>{fmt(a.date)}</h2>
              {a.task && <p className="muted">{t.evaluatedTask(a.task)}</p>}
            </div>
            <p className={`score-badge ${a.passed ? "ok" : "low"}`}>
              {a.total}/100 <span className="muted">· {a.passed ? t.passed : t.notPassed}</span>
            </p>
          </div>
          <div className="table-wrap">
            <table className="rubric">
              <thead>
                <tr>
                  <th scope="col">{t.rubricItem}</th>
                  <th scope="col">{t.score}</th>
                  <th scope="col">{t.evidence}</th>
                </tr>
              </thead>
              <tbody>
                {a.rubric.map((r) => (
                  <tr key={r.item}>
                    <th scope="row">
                      {r.item}
                      {r.comment && <span className="sub">{r.comment}</span>}
                    </th>
                    <td className="score-cell">
                      {r.score}/{r.weight}
                      <Meter value={r.score} max={r.weight} label={`${r.item}: ${r.score}/${r.weight}`} />
                    </td>
                    <td>
                      {r.evidence?.length ? (
                        <ul className="evidence">
                          {r.evidence.map((e, j) => (
                            <li key={j}>
                              <a href={`#/m/${module.id}/files?f=${encodeURIComponent(e.file)}${e.line ? `&l=${e.line}` : ""}`}>
                                <code>
                                  {e.file}
                                  {e.line ? `:${e.line}` : ""}
                                </code>
                              </a>
                              {e.note && <span className="sub">{e.note}</span>}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="muted">–</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {Boolean(a.strengths?.length || a.gaps?.length) && (
            <div className="cols eval-lists">
              {a.strengths?.length ? (
                <div>
                  <h3>{t.strengths}</h3>
                  <ul>
                    {a.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {a.gaps?.length ? (
                <div>
                  <h3>{t.gaps}</h3>
                  <ul>
                    {a.gaps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
          {a.defense?.length ? (
            <>
              <h3>{t.defense}</h3>
              <dl className="defense">
                {a.defense.map((d) => (
                  <div key={d.question}>
                    <dt>{d.question}</dt>
                    <dd>{d.answer}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}
          {a.next_step && (
            <p className="next-step">
              <strong>{t.nextStepEval}:</strong> {a.next_step}
            </p>
          )}
        </section>
      ))}
    </>
  );
}

function FilesTab({ module, files, selected, line }: { module: Module; files: FileEntry[]; selected?: string; line?: number }) {
  const { t } = useT();
  const base = `modules/${module.id}/`;
  const rel = files.map((f) => ({ ...f, rel: f.path.slice(base.length) }));
  const current = selected && rel.some((f) => f.rel === selected) ? selected : null;
  const content = useApi<FileContent>(current ? fileUrl(base + current) : null);
  if (!files.length)
    return (
      <div className="card">
        <Empty>{t.noFiles}</Empty>
      </div>
    );
  return (
    <div className="files">
      <nav className="card file-list" aria-label={t.files}>
        <ul>
          {rel.map((f) => {
            const slash = f.rel.lastIndexOf("/");
            return (
              <li key={f.rel}>
                <a href={`#/m/${module.id}/files?f=${encodeURIComponent(f.rel)}`} aria-current={current === f.rel ? "true" : undefined}>
                  {slash >= 0 && <span className="dir">{f.rel.slice(0, slash + 1)}</span>}
                  {f.rel.slice(slash + 1)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <section className="card file-view" aria-label={current ?? t.selectFile}>
        {!current ? (
          <Empty>{t.selectFile}</Empty>
        ) : !content.data ? (
          <p className="muted">{t.loading}</p>
        ) : (
          <>
            <p className="file-path">
              <code>{current}</code>
              {line ? <span className="muted"> · {t.lineLabel(line)}</span> : null}
            </p>
            {content.data.binary ? (
              <Empty>{t.binary}</Empty>
            ) : (
              <>
                {content.data.truncated && <p className="note muted">{t.truncated}</p>}
                <CodeView code={content.data.content ?? ""} language={langForFile(current)} highlightLine={line} />
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
