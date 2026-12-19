const NEWLINE_LATEX = [
  "eq",
  "u",
  "abla",
  "otin",
  "leq",
  "geq",
  "mid",
  "parallel",
  "ewline",
  "onumber",
  "exists",
];

function restoreCtrl(text: string, ctrl: string, letter: string, suffixes?: string[]): string {
  if (!suffixes) {
    return text.replace(new RegExp(`${ctrl}(?=[A-Za-z])`, "g"), `\\${letter}`);
  }
  const alt = suffixes.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return text.replace(new RegExp(`${ctrl}(?=(?:${alt})\\b)`, "g"), `\\${letter}`);
}

/** Repair LaTeX that JSON.parse ate, e.g. \frac → form-feed + "rac". */
export function repairJsonLatex(text: string): string {
  let out = text;
  out = restoreCtrl(out, "\u000c", "f");
  out = restoreCtrl(out, "\b", "b");
  out = restoreCtrl(out, "\r", "r");
  out = restoreCtrl(out, "\t", "t");
  out = restoreCtrl(out, "\n", "n", NEWLINE_LATEX);
  return out;
}

export function normalizeMathText(text: string): string {
  let out = repairJsonLatex(text ?? "");
  out = out.replace(/\\\(([\s\S]+?)\\\)/g, (_m, inner: string) => `$${inner}$`);
  out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_m, inner: string) => `$$${inner}$$`);
  return out;
}

export function repairLatexDeep<T>(value: T): T {
  if (typeof value === "string") return repairJsonLatex(value) as T;
  if (Array.isArray(value)) return value.map((item) => repairLatexDeep(item)) as T;
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      next[k] = repairLatexDeep(v);
    }
    return next as T;
  }
  return value;
}

export function parseModelJson<T>(text: string): T {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("no JSON in response");
  const raw = jsonMatch[0];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const escaped = raw.replace(/\\(?!["\\/bfnrtu])/g, "\\\\");
    parsed = JSON.parse(escaped);
  }
  return repairLatexDeep(parsed) as T;
}
