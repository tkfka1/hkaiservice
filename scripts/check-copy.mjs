// Copy lint for the example pages (docs/patterns/copy.md). It checks what a script can check:
// dead-end empty states, explanatory descriptions, "...", arrows in labels, backend or "does nothing" phrases.
// Meaning still needs a human (or an agent) reading each string.
import { readFileSync, readdirSync } from "node:fs";
import { ROOT } from "./lib/tokens.mjs";

const pages = ["index.html", ...readdirSync(`${ROOT}/examples`).filter((f) => f.endsWith(".html")).map((f) => `examples/${f}`)];
const problems = [];
const fail = (file, line, msg) => problems.push(`${file}:${line}  ${msg}`);

/** Return the markup of the element that starts at `start` (matches nested div/section of the same tag). */
function elementAt(html, start) {
  const tag = /^<(\w+)/.exec(html.slice(start))[1];
  const re = new RegExp(`<(/?)${tag}\\b`, "g");
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(start, html.indexOf(">", m.index) + 1);
  }
  return html.slice(start);
}
const lineOf = (html, i) => html.slice(0, i).split("\n").length;

// Phrases that explain the interface instead of showing it.
const EXPLAINS = [
  [/저장됩니다|동기화됩니다|기록됩니다/, "backend behavior"],
  [/없습니다|않습니다\./, "says something is missing or unavailable"],
  [/설명합니다|보여 줍니다|보여줍니다/, "describes the screen"],
  [/할 수 있습니다/, "describes what the user can do"],
];

for (const file of pages) {
  const html = readFileSync(`${ROOT}/${file}`, "utf8");

  for (const m of html.matchAll(/<(?:div|section)\b[^>]*class="[^"]*\bhk-empty\b[^"]*"/g)) {
    const el = elementAt(html, m.index);
    if (!/<(button|a)\b/.test(el)) fail(file, lineOf(html, m.index), "empty state without an action (dead end)");
    if (/hk-empty__desc/.test(el)) fail(file, lineOf(html, m.index), "empty state with a description sentence");
  }

  // Visible text, line by line. Chat transcripts, code and sprites are content, not UI copy.
  let skip = false;
  html.split("\n").forEach((raw, i) => {
    const n = i + 1;
    if (/<(script|style|pre|svg)\b/.test(raw)) skip = !/<\/(script|style|pre|svg)>/.test(raw);
    else if (/<\/(script|style|pre|svg)>/.test(raw)) { skip = false; return; }
    if (skip || /class="hk-(msg|prose|tool|code)\b/.test(raw)) return;
    const text = raw.replace(/<code>.*?<\/code>/g, "").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").trim();
    if (!text) return;
    if (/\.\.\./.test(text)) fail(file, n, `"..." in text, use "…": ${text.slice(0, 50)}`);
    for (const m of raw.matchAll(/<(button|a|label|summary)\b[^>]*>([^<]*)</g)) {
      if (/[→›»]|->|=>/.test(m[2])) fail(file, n, `arrow in a label: ${m[2].trim()}`);
    }
    if (/class="[^"]*\b(hk-help|hk-menu__desc|hk-setting__desc|hk-panel__desc|hk-page-header__desc)\b/.test(raw)) {
      for (const [re, why] of EXPLAINS) if (re.test(text)) fail(file, n, `${why}: ${text.slice(0, 50)}`);
    }
    if (/class="[^"]*\bhk-empty__/.test(raw)) {
      for (const [re, why] of EXPLAINS) if (re.test(text)) fail(file, n, `${why}: ${text.slice(0, 50)}`);
    }
  });
}

if (problems.length) {
  console.error(`Copy problems (see docs/patterns/copy.md):\n${problems.map((p) => `  ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`Copy checks passed on ${pages.length} pages.`);
