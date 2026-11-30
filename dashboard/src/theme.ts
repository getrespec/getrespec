// Light or dark: the learner's pick from the header button, kept in this browser; otherwise the system's.
export type Theme = "light" | "dark";
const KEY = "respec-theme";

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null; // storage blocked: follow the system
  }
}

export const systemTheme = (): Theme => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
export const currentTheme = (): Theme => stored() ?? systemTheme();

/** Applies the stored pick, if any, before the first render so the page doesn't flash. */
export function applyStoredTheme() {
  const t = stored();
  if (t) document.documentElement.dataset.theme = t;
}

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {
    // storage blocked: the pick lasts until the page reloads
  }
}
