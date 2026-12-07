// Build hkaiservice: tokens → CSS/JSON, bundle CSS and JS, regenerate DESIGN.md's generated parts,
// docs/tokens.md, the icon sprite in example pages, and the template folders.
// Usage: node scripts/build.mjs          (write changed files)
//        node scripts/build.mjs --check  (exit 1 if any generated file is stale)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/tokens.mjs";
import { tokensCss, tokensJson, tokensDoc } from "./lib/token-outputs.mjs";
import { cssBundle, jsBundle } from "./lib/bundle.mjs";
import { designMd } from "./lib/design-md.mjs";
import { pagesWithIcons, templates } from "./lib/pages.mjs";

const outputs = new Map();
const emit = (rel, content) => outputs.set(rel, content.endsWith("\n") ? content : `${content}\n`);
const read = (rel) => readFileSync(path.join(ROOT, rel), "utf8");

const css = tokensCss();
emit("dist/tokens.css", css);
emit("dist/tokens.json", tokensJson());
emit("dist/hkaiservice.css", cssBundle(css));
emit("dist/hk.js", jsBundle());
emit("DESIGN.md", designMd());
emit("docs/tokens.md", tokensDoc());
for (const [rel, html] of pagesWithIcons()) emit(rel, html);
for (const [rel, content] of templates((rel) => outputs.get(rel) ?? read(rel))) emit(rel, content);

const CHECK = process.argv.includes("--check");
let stale = 0;
for (const [rel, content] of outputs) {
  const abs = path.join(ROOT, rel);
  if ((existsSync(abs) ? readFileSync(abs, "utf8") : null) === content) continue;
  if (CHECK) {
    console.error(`stale: ${rel}`);
    stale++;
  } else {
    mkdirSync(path.dirname(abs), { recursive: true });
    writeFileSync(abs, content);
    console.log(`wrote ${rel}`);
  }
}
if (CHECK && stale) { console.error(`${stale} generated file(s) out of date. Run: npm run build`); process.exit(1); }
if (CHECK) console.log("Generated files are up to date.");
