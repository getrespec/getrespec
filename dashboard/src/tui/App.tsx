import { useEffect, useMemo, useState } from "react";
import { existsSync, watch, type FSWatcher } from "node:fs";
import { join } from "node:path";
import { Box, Text, useApp, useInput, useWindowSize } from "ink";
import { stringsFor, type Strings } from "../i18n";
import { nextAction, progress } from "../lib";
import { label, loadLearner } from "./data";
import { C, type Line, type Seg } from "./lines";
import { FILTERS, activity, curriculum, fileLines, header, moduleBody, moduleView, overview, reviews, tabFile, type Filter, type SubTab } from "./screens";
import { copyText, openInBrowser, openPath } from "./system";

export const MIN_COLUMNS = 40;
export const MIN_ROWS = 12;

type Nav = { kind: "home"; tab: number } | { kind: "module"; id: string; tab: SubTab | null; file: string | null; from: number };

function SegText({ seg }: { seg: Seg }) {
  return (
    <Text color={seg.color} bold={seg.bold} dimColor={seg.dim} italic={seg.italic}>
      {seg.text}
    </Text>
  );
}

// A selectable line starts with a marker, so the selection shows without color too (NO_COLOR).
function Row({ line, selected = false, width }: { line: Line; selected?: boolean; width?: number }) {
  if (!line.left.length && !line.right) return <Text> </Text>;
  const marker = line.key ? (selected ? "› " : "  ") : "";
  return (
    <Box>
      <Box flexGrow={1} flexShrink={1} overflow="hidden">
        <Text wrap="truncate-end" inverse={selected}>
          {marker && <Text bold={selected}>{marker}</Text>}
          {line.left.map((s, i) => (
            <SegText key={i} seg={s} />
          ))}
        </Text>
      </Box>
      {line.right && (
        // At most half the width, so a long result never hides the title.
        <Box flexShrink={0} marginLeft={2} maxWidth={width ? Math.max(12, Math.floor(width / 2)) : undefined}>
          <Text wrap="truncate-end" inverse={selected}>
            {line.right.map((s, i) => (
              <SegText key={i} seg={s} />
            ))}
          </Text>
        </Box>
      )}
    </Box>
  );
}

/** Lines as rows, without the keys: what --once prints. */
export function Rows({ lines, width }: { lines: Line[]; width?: number }) {
  return (
    <Box flexDirection="column">
      {lines.map((l, i) => (
        <Row key={i} line={l} width={width} />
      ))}
    </Box>
  );
}

const rule = (w: number): Line => ({ left: [{ text: "─".repeat(w), dim: true }] });

function TabBar({ names, current }: { names: string[]; current: number }) {
  return (
    <Text wrap="truncate-end">
      {names.map((n, i) => (
        <Text key={n}>
          {i > 0 ? "  " : ""}
          {i === current ? (
            <Text inverse bold>
              {` ${n} `}
            </Text>
          ) : (
            <Text dimColor>{` ${n} `}</Text>
          )}
        </Text>
      ))}
    </Text>
  );
}

/** Follows learner/: reloads on every change; before /respec start there's no folder yet, so it checks each second. */
function useLearnerVersion(learnerDir: string, live: boolean) {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!live) return;
    let watcher: FSWatcher | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let poll: ReturnType<typeof setTimeout> | undefined;
    const bump = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setVersion((v) => v + 1), 150);
    };
    const follow = () => {
      if (!existsSync(learnerDir)) {
        poll = setTimeout(follow, 1000);
        return;
      }
      bump();
      try {
        watcher = watch(learnerDir, { recursive: true }, bump);
      } catch {
        try {
          watcher = watch(learnerDir, bump); // no recursive watching here: state.json still reloads
        } catch {
          poll = setInterval(bump, 2000);
        }
      }
    };
    follow();
    return () => {
      watcher?.close();
      clearTimeout(timer);
      clearTimeout(poll);
      clearInterval(poll);
    };
  }, [learnerDir, live]);
  return version;
}

export type AppProps = { learnerDir: string; port: number; live?: boolean; columns?: number; rows?: number };

export function App({ learnerDir, port, live = true, columns: fixedCols, rows: fixedRows }: AppProps) {
  const size = useWindowSize();
  const cols = fixedCols ?? size.columns;
  const rows = fixedRows ?? size.rows;
  const version = useLearnerVersion(learnerDir, live);
  const loaded = useMemo(() => loadLearner(learnerDir), [learnerDir, version]);
  const { t, lang } = useMemo(() => (loaded.kind === "ok" ? stringsFor(loaded.state.learner?.language, loaded.uiStrings) : stringsFor("en")), [loaded]);
  const { exit } = useApp();

  const [nav, setNav] = useState<Nav>({ kind: "home", tab: 0 });
  const [cursor, setCursor] = useState<Record<string, number>>({});
  const [scroll, setScroll] = useState<Record<string, number>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const state = loaded.kind === "ok" ? loaded.state : null;
  const view = useMemo(() => (state && nav.kind === "module" ? moduleView(learnerDir, state, nav.id) : null), [state, nav, learnerDir, version]);
  const subTab: SubTab | null = view && nav.kind === "module" ? (nav.tab && view.tabs.includes(nav.tab) ? nav.tab : view.initial) : null;

  // ----- what the screen shows -----
  const width = cols;
  const head: Line[] = [];
  let tabBar: { names: string[]; current: number } | null = null;
  let body: Line[] = [];
  let listKey: string | null = null; // which list the cursor moves in, if any
  let textKey = "";
  if (state) {
    head.push(header(t, state));
    if (nav.kind === "home") {
      tabBar = { names: t.tui.tabs, current: nav.tab };
      if (nav.tab === 0) body = overview(t, state, width);
      if (nav.tab === 1) {
        const top: Line[] = [];
        if (searching || query) top.push({ left: [{ text: `${t.tui.search}: `, dim: true }, { text: query + (searching ? "▏" : ""), bold: true }, ...(searching ? [{ text: `  ${t.tui.searchHint}`, dim: true }] : [])] });
        if (filter !== "all") top.push({ left: [{ text: t.tui.filterLabel(t.tui.filters[filter]), color: C.accent }] });
        body = [...top, ...(top.length ? [{ left: [] }] : []), ...curriculum(t, state, filter, query)];
        listKey = "curriculum";
      }
      if (nav.tab === 2) {
        body = reviews(t, state);
        listKey = "reviews";
      }
      if (nav.tab === 3) body = activity(t, state);
      textKey = `home${nav.tab}`;
    } else if (view && subTab) {
      const m = view.module;
      head.push({
        left: [{ text: "← ", dim: true }, { text: `${m.id} · `, dim: true }, { text: m.title, bold: true }],
        right: [{ text: `${t.types[m.type] ?? m.type} · ${t.status[m.status] ?? m.status}`, dim: true }],
      });
      tabBar = { names: view.tabs.map((k) => t.tabs[k]), current: view.tabs.indexOf(subTab) };
      if (subTab === "files" && nav.file) {
        body = [{ left: [{ text: label(nav.file), bold: true }] }, { left: [] }, ...fileLines(t, learnerDir, m.id, nav.file)];
        textKey = `file:${m.id}:${nav.file}`;
      } else {
        body = moduleBody(t, learnerDir, view, subTab, width, lang);
        if (subTab === "files") listKey = `files:${m.id}`;
        textKey = `mod:${m.id}:${subTab}`;
      }
    } else {
      body = [{ left: [{ text: nav.kind === "module" ? `${nav.id}?` : "", dim: true }] }];
    }
  } else {
    const sp = join(learnerDir, "state.json");
    body =
      loaded.kind === "old"
        ? [{ left: [{ text: t.oldSchema }] }, { left: [{ text: "node scripts/migrate-state.mjs", color: C.accent }] }]
        : loaded.kind === "unreadable"
          ? [{ left: [{ text: `${t.loading} ${sp}`, dim: true }] }]
          : [{ left: [{ text: t.noStateTitle, bold: true }] }, { left: [{ text: `${t.noState} ` }, { text: "/respec start", color: C.accent }] }];
  }

  const keys = !state ? "q" : nav.kind === "home" ? t.tui.keysHome : subTab === "files" && !nav.file ? t.tui.keysFiles : t.tui.keysModule;
  const bodyHeight = live ? Math.max(1, rows - head.length - (tabBar ? 1 : 0) - 3) : body.length;

  // Selectable rows of the current list, and where the cursor is.
  const selectable = listKey ? body.map((l, i) => (l.key ? i : -1)).filter((i) => i >= 0) : [];
  const cur = listKey ? Math.min(cursor[listKey] ?? 0, Math.max(0, selectable.length - 1)) : 0;
  const selectedLine = selectable.length ? selectable[cur] : -1;
  const maxScroll = Math.max(0, body.length - bodyHeight);
  const offset = listKey
    ? Math.min(maxScroll, Math.max(0, selectedLine - Math.floor(bodyHeight / 2)))
    : Math.min(maxScroll, scroll[textKey] ?? 0);

  const position = body.length > bodyHeight ? [{ text: `${offset + 1}–${Math.min(body.length, offset + bodyHeight)}/${body.length}`, dim: true }] : undefined;
  const footer: Line = message ? { left: [{ text: message, color: C.accent }] } : { left: [{ text: keys, dim: true }], right: position };

  // ----- keys -----
  const moveCursor = (d: number) => listKey && setCursor((c) => ({ ...c, [listKey!]: Math.min(Math.max(0, cur + d), Math.max(0, selectable.length - 1)) }));
  const moveScroll = (d: number) => setScroll((s) => ({ ...s, [textKey]: Math.min(Math.max(0, offset + d), maxScroll) }));
  const move = (d: number) => (listKey ? moveCursor(d) : moveScroll(d));
  const page = Math.max(1, bodyHeight - 2);
  const openModule = (id: string | undefined, from: number) => id && state?.curriculum?.modules?.some((m) => m.id === id) && setNav({ kind: "module", id, tab: null, file: null, from });
  const command = state ? nextAction(t, state, progress(state)).cmd : "/respec start";
  const flash = (p: Promise<string> | string) => void Promise.resolve(p).then(setMessage);

  useInput(
    (input, key) => {
      if (searching) {
        if (key.return) setSearching(false);
        else if (key.escape) {
          setQuery("");
          setSearching(false);
        } else if (key.backspace || key.delete) setQuery((q) => q.slice(0, -1));
        else if (input && !key.ctrl && !key.meta && !/[\x00-\x1f]/.test(input)) setQuery((q) => q + input);
        return;
      }
      setMessage(null);
      if (input === "q") return exit();
      if (key.upArrow || input === "k") return move(-1);
      if (key.downArrow || input === "j") return move(1);
      if (key.pageUp) return move(-page);
      if (key.pageDown || input === " ") return move(page);
      if (key.home || input === "g") return move(-1e6);
      if (key.end || input === "G") return move(1e6);
      if (input === "c") return flash(copyText(command).then((ok) => (ok ? t.tui.copied(command) : t.tui.copyFailed(command))));
      if (!state) return;

      if (nav.kind === "home") {
        const tabs = t.tui.tabs.length;
        if (/^[1-4]$/.test(input)) return setNav({ kind: "home", tab: Number(input) - 1 });
        if (key.rightArrow || (key.tab && !key.shift)) return setNav({ kind: "home", tab: (nav.tab + 1) % tabs });
        if (key.leftArrow || (key.tab && key.shift)) return setNav({ kind: "home", tab: (nav.tab + tabs - 1) % tabs });
        if (input === "/") {
          setNav({ kind: "home", tab: 1 });
          return setSearching(true);
        }
        if (input === "f") {
          setNav({ kind: "home", tab: 1 });
          return setFilter((f) => FILTERS[(FILTERS.indexOf(f) + 1) % FILTERS.length]);
        }
        if (key.escape && (query || filter !== "all")) {
          setQuery("");
          return setFilter("all");
        }
        if (key.return) return openModule(nav.tab === 0 ? progress(state).active?.id : body[selectedLine]?.key, nav.tab);
        if (input === "o") {
          const id = nav.tab === 0 ? progress(state).active?.id : listKey ? body[selectedLine]?.key : undefined;
          return flash(openInBrowser(port, id ? `#/m/${encodeURIComponent(id)}` : "#/", t));
        }
        return;
      }

      if (!view || !subTab) {
        if (key.escape || key.backspace) setNav({ kind: "home", tab: 1 });
        return;
      }
      const id = view.module.id;
      if (key.escape || key.backspace || input === "h") {
        if (nav.file) return setNav({ ...nav, file: null });
        return setNav({ kind: "home", tab: nav.from });
      }
      const ti = view.tabs.indexOf(subTab);
      if (key.rightArrow || (key.tab && !key.shift)) return setNav({ ...nav, tab: view.tabs[(ti + 1) % view.tabs.length], file: null });
      if (key.leftArrow || (key.tab && key.shift)) return setNav({ ...nav, tab: view.tabs[(ti + view.tabs.length - 1) % view.tabs.length], file: null });
      if (input === "[" || input === "]") {
        const mods = state.curriculum?.modules ?? [];
        const i = mods.findIndex((m) => m.id === id) + (input === "]" ? 1 : -1);
        if (mods[i]) setNav({ kind: "module", id: mods[i].id, tab: null, file: null, from: nav.from });
        return;
      }
      if (key.return && subTab === "files" && !nav.file && body[selectedLine]?.key) return setNav({ ...nav, file: body[selectedLine].key! });
      if (input === "o") {
        const file = subTab === "files" ? (nav.file ?? body[selectedLine]?.key) : null;
        return flash(openInBrowser(port, `#/m/${encodeURIComponent(id)}/${subTab}${file ? `?f=${encodeURIComponent(file)}` : ""}`, t));
      }
      if (input === "e") {
        const rel = subTab === "files" ? (nav.file ?? body[selectedLine]?.key) : tabFile(view, subTab);
        if (rel) flash(openPath(join(learnerDir, "modules", id, rel)).then((ok) => (ok ? t.tui.opened(label(`modules/${id}/${rel}`)) : t.tui.openFailed)));
      }
    },
    { isActive: live },
  );

  if (live && (cols < MIN_COLUMNS || rows < MIN_ROWS)) {
    return (
      <Text wrap="truncate-end">
        {t.tui.tooSmall(MIN_COLUMNS, MIN_ROWS)} · q
      </Text>
    );
  }

  const visible = body.slice(offset, offset + bodyHeight);
  return (
    <Box flexDirection="column" width={cols} height={live ? rows : undefined}>
      {head.map((l, i) => (
        <Row key={`h${i}`} line={l} width={cols} />
      ))}
      {tabBar && <TabBar names={tabBar.names} current={tabBar.current} />}
      <Row line={rule(cols)} />
      <Box flexDirection="column" height={live ? bodyHeight : undefined}>
        {visible.map((l, i) => (
          <Row key={i} line={l} selected={offset + i === selectedLine} width={cols} />
        ))}
      </Box>
      {live && (
        <>
          <Row line={rule(cols)} />
          <Row line={footer} width={cols} />
        </>
      )}
    </Box>
  );
}

export type { Strings };
