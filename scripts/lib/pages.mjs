// Example pages and templates: inline the icon sprite, and derive the standalone templates
// (template/ from examples/starter.html, template-workbench/ from examples/workbench.html).
import { readdirSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./tokens.mjs";
import { toHex } from "./tokens.mjs";
import { pkg, src, CDN, light, dark, resolve } from "./context.mjs";

const ICONS = /<!-- hk:icons:start -->[^]*?<!-- hk:icons:end -->/;
const HEAD = /<!-- hk:head:start -->[^]*?<!-- hk:head:end -->/;

/** Phone and iOS meta tags. theme-color follows the canvas token in each mode. */
function headMeta() {
  const canvas = (t) => toHex(resolve(t, t.get("color.bg.canvas").value));
  return `<!-- hk:head:start -->
  <meta name="theme-color" content="${canvas(light)}" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="${canvas(dark)}" media="(prefers-color-scheme: dark)">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <!-- hk:head:end -->`;
}

/** Pages with the sprite region, as [relativePath, content] with the current sprite inlined. */
export function pagesWithIcons() {
  const sprite = src("examples/icons.svg").trim();
  const pages = ["index.html", ...readdirSync(path.join(ROOT, "examples")).filter((f) => f.endsWith(".html")).map((f) => `examples/${f}`)];
  return pages
    .map((page) => [page, src(page)])
    .filter(([, html]) => ICONS.test(html) || HEAD.test(html))
    .map(([page, html]) => [page, html
      .replace(ICONS, `<!-- hk:icons:start -->\n${sprite}\n<!-- hk:icons:end -->`)
      .replace(HEAD, headMeta())]);
}

/** Point an example page at the CDN and replace its leading comment. Throws if a repo-relative path remains. */
function standalone(html, name, comment, extra = []) {
  let out = html
    .replace('href="../dist/hkaiservice.css"', `href="${CDN}/hkaiservice.css"`)
    .replace('src="../dist/hk.js"', `src="${CDN}/hk.js"`)
    .replace('class="hk-sidebar__brand" href="../"', 'class="hk-sidebar__brand" href="./"');
  for (const [a, b] of extra) out = out.replace(a, b);
  out = out.replace(/^<!doctype html>\n(?:<!--[^]*?-->\n)?/i, `<!doctype html>\n<!-- ${comment} -->\n`);
  if (/\.\.\//.test(out)) throw new Error(`${name}/index.html still has a ../ path`);
  if (!out.startsWith("<!doctype html>")) throw new Error(`${name}/index.html must start with <!doctype html>`);
  return out;
}

/** Template folders as [relativePath, content]. `page(rel)` returns the up-to-date example page. */
export function templates(page) {
  const agents = src("agents/AGENTS.snippet.cdn.md");
  const starter = standalone(
    page("examples/starter.html").replace(/\s*<!-- Paths point into this repo\.[^]*?-->\n/, "\n"),
    "template",
    `hkaiservice v${pkg.version} template. Generated from examples/starter.html by scripts/build.mjs.
     Copy this folder to start a new service. Change the nav, .hk-main__title, the content of .hk-content and the chat handler.`,
  );
  const workbench = standalone(
    page("examples/workbench.html"),
    "template-workbench",
    `hkaiservice v${pkg.version} workbench template (compact density, list | detail).
     Generated from examples/workbench.html. Replace the sample agents with your data; keep the shell.
     Patterns: https://github.com/tkfka1/hkaiservice/blob/main/docs/patterns/workbench.md`,
    [['src="workbench.js"', 'src="app.js"'], ['href="settings.html"', 'href="#"']],
  );
  return [
    ["template/index.html", starter],
    ["template/AGENTS.md", agents],
    ["template/CLAUDE.md", "@AGENTS.md\n"],
    ["template-workbench/index.html", workbench],
    ["template-workbench/app.js", src("examples/workbench.js").replace("/* Demo only: wiring for examples/workbench.html.", "/* Starter wiring (from examples/workbench.js).")],
    ["template-workbench/AGENTS.md", agents.replace("## UI: hkaiservice design system", "## UI: hkaiservice design system (workbench: compact density, list | detail shell)")],
    ["template-workbench/CLAUDE.md", "@AGENTS.md\n"],
  ];
}
