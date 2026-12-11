// learner/.env for the web-app scripts (login.mjs, sync.mjs): read variables, set or remove some.
// Writing keeps every other line, so the learner's API keys are never lost.
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const lines = (file) => (existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/) : []);
const pattern = (name) => new RegExp(`^\\s*(?:export\\s+)?${name}\\s*=\\s*(.*?)\\s*$`);

/** The process environment wins (empty counts as unset), then the file; quotes are removed. */
export function envVar(file, name) {
  return process.env[name] || fileVars(file, name)[0];
}

/**
 * The file only, all names from one read so a token and its app always belong together.
 * For the connection and the sync agreement, which an exported variable must not override.
 */
export function fileVars(file, ...names) {
  const all = lines(file);
  return names.map((name) => all.find((l) => pattern(name).test(l))?.match(pattern(name))[1].replace(/^(["'])(.*)\1$/, "$2"));
}

/**
 * Sets each `name=value`, or removes the variable when its value is null, in one write: a temporary
 * file renamed over learner/.env, so an interrupted write never leaves half a connection.
 * The file stays private (0600).
 */
export function setEnvVars(file, vars) {
  const names = Object.keys(vars);
  const kept = lines(file).filter((l) => !names.some((name) => pattern(name).test(l)));
  while (kept.length && kept.at(-1) === "") kept.pop();
  for (const name of names) if (vars[name] != null) kept.push(`${name}=${vars[name]}`);
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, kept.length ? kept.join("\n") + "\n" : "", { mode: 0o600 });
  renameSync(tmp, file);
}
