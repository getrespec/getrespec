import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef } from "react";
import type { Module } from "../types";
import { useT } from "../i18n";
import { highlightBlock, highlightLines } from "../highlight";
import { stagesFor } from "../lib";

// Turns inline code that names a module file (`examples/tokens.ts`, `work/src/Chat.tsx:40`) or a
// module id (`m05`) into a link. Returns null when the text isn't a known file or module.
export type Linker = (text: string) => string | null;

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Hast = { type: string; tagName?: string; value?: string; children?: Hast[]; properties?: Record<string, unknown> };

// Lesson shapes, from the app's module page redesign (respec-app, 2026-12-08), built as rehype
// plugins so the Markdown stays plain and the page decides the layout.
const hText = (n: Hast): string => (n.type === "text" ? (n.value ?? "") : (n.children ?? []).map(hText).join(""));
const el = (tagName: string, children: Hast[], properties: Record<string, unknown> = {}): Hast => ({ type: "element", tagName, properties, children });
const blank = (n: Hast) => n.type === "text" && /^[\s.:;–—-]*$/.test(n.value ?? "");
const opensWithBold = (n: Hast) => n.tagName === "p" && n.children?.[0]?.tagName === "strong";

// Drops the separator after a leading label: "**Term** – text" or "**What it is.** text".
function afterLabel(children: Hast[]): Hast[] {
  const rest = children.slice(1);
  if (rest[0]?.type === "text") rest[0] = { ...rest[0], value: rest[0].value!.replace(/^\s*[–—:-]?\s*/, "") };
  return rest.filter((c) => !(c.type === "text" && c.value === ""));
}

// Gives ### headings ids under the section's id, for the contents rail (focusable for its links).
const h3Ids = (prefix: string) => () => (tree: Hast) => {
  for (const n of tree.children ?? []) if (n.tagName === "h3") n.properties = { ...n.properties, id: `${prefix}--${slug(hText(n))}`, tabIndex: -1 };
};

// Concept sections: each ### concept is a run of "**Label.** text" paragraphs. The first one (what it
// is) becomes the lead paragraph without its label; the others get the label as a small heading above
// the text; a part that is only inline code ("**In a real call.** `messages: […]`") becomes a code block.
const conceptParts = () => (tree: Hast) => {
  const out: Hast[] = [];
  let lead = false;
  for (const n of tree.children ?? []) {
    if (n.tagName === "h3") lead = true;
    if (!opensWithBold(n)) {
      out.push(n);
      continue;
    }
    const label = hText(n.children![0]).replace(/[.:]\s*$/, "");
    const rest = afterLabel(n.children!);
    if (lead) {
      lead = false;
      out.push(el("p", rest, { className: ["lead"] }));
      continue;
    }
    out.push(el("h4", [{ type: "text", value: label }], { className: ["part"] }));
    const meaningful = rest.filter((c) => !blank(c));
    if (meaningful.length === 1 && meaningful[0].tagName === "code") out.push(el("pre", [el("code", meaningful[0].children ?? [], { className: ["language-text"] })]));
    else out.push(el("p", rest));
  }
  tree.children = out;
};

// Terms sections: a list of "**Term** – explanation" items becomes a definition list.
const termList = () => (tree: Hast) => {
  tree.children = (tree.children ?? []).map((n) => {
    if (n.tagName !== "ul") return n;
    const items = (n.children ?? []).filter((c) => c.tagName === "li");
    // A loose list wraps each item in a <p>; look inside it.
    const body = (li: Hast) => {
      const kids = (li.children ?? []).filter((c) => !blank(c));
      return kids.length === 1 && kids[0].tagName === "p" ? kids[0].children! : li.children!;
    };
    if (!items.length || !items.every((li) => body(li)[0]?.tagName === "strong")) return n;
    return el(
      "dl",
      items.map((li) => el("div", [el("dt", body(li)[0].children ?? []), el("dd", afterLabel(body(li)))])),
      { className: ["terms"] },
    );
  });
};

// Markdown written by the agent. Raw HTML is not rendered (react-markdown default), so
// generated content can't inject markup. External links open in a new tab.
// kind: the lesson section's kind (concept, terms) picks its shape; idPrefix: ids for ### headings.
export function Markdown({ children, linker, kind, idPrefix }: { children: string; linker?: Linker; kind?: string | null; idPrefix?: string }) {
  const rehype = [...(idPrefix ? [h3Ids(idPrefix)] : []), ...(kind === "concept" ? [conceptParts] : []), ...(kind === "terms" ? [termList] : [])];
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={rehype}
        components={{
          code: ({ className, children }) => {
            const lang = /language-(\w+)/.exec(className ?? "")?.[1];
            const text = String(children ?? "");
            // Inline code has no language class and no newline.
            if (!lang && !text.includes("\n")) {
              const href = linker?.(text);
              return href ? (
                <a className="code-link" href={href}>
                  <code>{children}</code>
                </a>
              ) : (
                <code>{children}</code>
              );
            }
            return <code className="hljs" dangerouslySetInnerHTML={{ __html: highlightBlock(text.replace(/\n$/, ""), lang) }} />;
          },
          // Long lines scroll inside the block; tabIndex lets keyboard users scroll it too (axe scrollable-region-focusable).
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noreferrer noopener">
              {children}
            </a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

export function CodeView({ code, language, highlightLine }: { code: string; language?: string; highlightLine?: number }) {
  const lines = highlightLines(code, language);
  const ref = useRef<HTMLTableRowElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Scroll only the code box, so the page (and its sticky header) stays put.
    if (highlightLine && ref.current && box.current) {
      box.current.scrollTop = ref.current.offsetTop - box.current.clientHeight / 2;
    }
  }, [highlightLine, code]);
  return (
    <div className="code" ref={box} tabIndex={0} role="region" aria-label={language ? `Code (${language})` : "Code"}>
      <table>
        <tbody>
          {lines.map((html, i) => (
            <tr key={i} id={`L${i + 1}`} ref={highlightLine === i + 1 ? ref : undefined} className={highlightLine === i + 1 ? "hl" : undefined}>
              <td className="ln" aria-hidden="true">
                {i + 1}
              </td>
              <td className="lc">
                <code className="hljs" dangerouslySetInnerHTML={{ __html: html || " " }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const STATUS_ICON: Record<string, string> = { completed: "✓", assisted: "◐", active: "▶", locked: "" };

export function StatusMark({ status }: { status: Module["status"] }) {
  const { t } = useT();
  return (
    <span className={`status st-${status}`}>
      <span className="status-icon" aria-hidden="true">
        {STATUS_ICON[status]}
      </span>
      <span className="status-label">{t.status[status]}</span>
    </span>
  );
}

// Icon-only status for dense lists; the label is still read by screen readers.
export function StatusIcon({ status }: { status: Module["status"] }) {
  const { t } = useT();
  return (
    <span className={`status st-${status}`} title={t.status[status]}>
      <span className="status-icon" aria-hidden="true">
        {status === "locked" ? (
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <rect x="1.5" y="4.5" width="7" height="5" rx="1" fill="currentColor" />
            <path d="M3 4.5V3a2 2 0 0 1 4 0v1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        ) : (
          STATUS_ICON[status]
        )}
      </span>
      <span className="sr-only">{t.status[status]}</span>
    </span>
  );
}

// A compact stage indicator for list rows: one segment per stage.
export function StageBar({ module }: { module: Module }) {
  const { t } = useT();
  const steps = stagesFor(module);
  const cur = module.stage === "review" ? "quiz" : module.stage;
  const idx = module.stage === "done" ? steps.length : steps.indexOf(cur ?? "");
  return (
    <span className="stagebar" role="img" aria-label={t.stageLabel(t.stageNames[module.stage ?? ""] ?? "")}>
      {steps.map((s, i) => (
        <span key={s} className={i < idx ? "past" : i === idx ? "current" : ""} />
      ))}
    </span>
  );
}

export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  const p = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p}>
      <span style={{ width: `${p}%` }} />
    </div>
  );
}

export function Stepper({ module }: { module: Module }) {
  const { t } = useT();
  const steps = stagesFor(module);
  const cur = module.stage === "review" ? "quiz" : module.stage === "done" ? "__done" : module.stage;
  const idx = cur === "__done" ? steps.length : steps.indexOf(cur ?? "");
  return (
    <ol className="stepper" aria-label={t.stageLabel(t.stageNames[module.stage ?? ""] ?? "")}>
      {steps.map((s, i) => {
        const state = i < idx ? "past" : i === idx ? "current" : "future";
        const label = s === cur && module.stage === "review" ? `${t.stageNames.quiz} · ${t.stageNames.review}` : t.stageNames[s];
        return (
          <li key={s} className={`step ${state}`} aria-current={state === "current" ? "step" : undefined}>
            <span className="dot" aria-hidden="true" />
            {label}
          </li>
        );
      })}
    </ol>
  );
}

export function Cmd({ children }: { children: string }) {
  return <code className="cmd">{children}</code>;
}

export function Tile({ label, value, sub, children }: { label: string; value: React.ReactNode; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="tile">
      <div className="tile-label">{label}</div>
      <div className="tile-value">{value}</div>
      {sub && <div className="tile-sub">{sub}</div>}
      {children}
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="empty">{children}</p>;
}
