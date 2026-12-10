// learner/.env for the web-app scripts (login.mjs, sync.mjs): read one variable, set or remove one.
// Writing keeps every other line, so the learner's API keys are never lost.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const lines = (file) => (existsSync(file) ? readFileSync(file, "utf8").split(/\r?\n/) : []);
const pattern = (name) => new RegExp(`^\\s*(?:export\\s+)?${name}\\s*=\\s*(.*?)\\s*$`);

/** The process environment wins (empty counts as unset), then the file; quotes are removed. */
export function envVar(file, name) {
  return process.env[name] || fileVar(file, name);
}

/** The file only: for the token and the sync agreement, which an exported variable must not override. */
export function fileVar(file, name) {
  const line = lines(file).find((l) => pattern(name).test(l));
  return line?.match(pattern(name))[1].replace(/^(["'])(.*)\1$/, "$2");
}

/** Sets `name=value`, or removes the variable when value is null. The file stays private (0600). */
export function setEnvVar(file, name, value) {
  const kept = lines(file).filter((l) => !pattern(name).test(l));
  while (kept.length && kept.at(-1) === "") kept.pop();
  if (value != null) kept.push(`${name}=${value}`);
  writeFileSync(file, kept.length ? kept.join("\n") + "\n" : "", { mode: 0o600 });
}
