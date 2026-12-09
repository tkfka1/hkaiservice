// dist/hkaiservice.css (tokens + layered CSS sources) and dist/hk.js (ES modules in src/js bundled by esbuild).
import path from "node:path";
import { buildSync } from "esbuild";
import { ROOT } from "./tokens.mjs";
import { pkg, src, BANNER } from "./context.mjs";

// Cascade order. Inside hk.components the file order matters for rules of equal specificity.
const LAYERS = "@layer hk.tokens, hk.base, hk.components, hk.shell, hk.utilities;";
export const CSS_SOURCES = [
  "src/css/base.css",
  ...["button", "form", "data", "navigation", "feedback", "overlays", "chat", "interaction"].map((f) => `src/css/components/${f}.css`),
  "src/css/shell.css",
  "src/css/mobile.css",
  "src/css/utilities.css",
];

export function cssBundle(tokensCss) {
  const withoutBanner = tokensCss.replace(/^\/\*![^]*?\*\/\n/, "");
  return [BANNER, LAYERS, withoutBanner, ...CSS_SOURCES.map(src)].join("\n");
}

/** One dependency-free script (an IIFE, readable, not minified). */
export function jsBundle() {
  const { outputFiles } = buildSync({
    entryPoints: [path.join(ROOT, "src/js/index.js")],
    bundle: true,
    format: "iife",
    target: "es2020",
    write: false,
    legalComments: "none",
    define: { __HK_VERSION__: JSON.stringify(pkg.version) },
  });
  return `/*! hkaiservice v${pkg.version} | MIT | generated from src/js by scripts/build.mjs, do not edit */\n${outputFiles[0].text}`;
}
