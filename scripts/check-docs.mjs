// Every .hk-* class defined in src/css must be mentioned in docs/ or DESIGN.md, so agents can find it.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/tokens.mjs";

const walk = (dir, ext) => readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((d) => {
  const rel = `${dir}/${d.name}`;
  if (d.isDirectory()) return rel.endsWith("/research") ? [] : walk(rel, ext);
  return rel.endsWith(ext) ? [rel] : [];
});
const read = (rel) => readFileSync(path.join(ROOT, rel), "utf8");
const css = walk("src/css", ".css").map(read).join("\n");
const docs = [...walk("docs", ".md"), "DESIGN.md"].map(read).join("\n");
const classes = [...new Set([...css.matchAll(/\.(hk-[a-z0-9_-]+)/g)].map((m) => m[1]))].sort();
const missing = classes.filter((c) => !new RegExp(`\\b${c}\\b`).test(docs));
if (missing.length) {
  console.error(`Undocumented classes (add them to docs/components/*.md): ${missing.join(", ")}`);
  process.exit(1);
}
console.log(`All ${classes.length} classes are documented.`);
