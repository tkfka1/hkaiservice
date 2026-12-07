// DESIGN.md (Google DESIGN.md format): regenerate the YAML front matter and the generated regions
// (<!-- hk:NAME:start --> … <!-- hk:NAME:end -->) from the tokens. The prose is hand-written.
import { toHex } from "./tokens.mjs";
import { src, light, dark, ACCENTS, themeMaps, DEFAULT_ACCENT, accentDescription, cssVar, resolve } from "./context.mjs";

const hex = (tokens, p) => toHex(resolve(tokens, tokens.get(p).value));
const px = (tokens, p) => { const d = resolve(tokens, tokens.get(p).value); return d.unit === "rem" ? `${d.value * 16}px` : `${d.value}${d.unit}`; };
const q = (s) => `"${s}"`;
const COLOR_MAP = [
  ["canvas", "color.bg.canvas"], ["surface", "color.bg.surface"], ["sunken", "color.bg.sunken"],
  ["muted", "color.bg.muted"], ["field", "color.bg.field"], ["control", "color.bg.control"], ["on-surface", "color.fg.default"], ["on-surface-muted", "color.fg.muted"],
  ["on-surface-subtle", "color.fg.subtle"], ["border", "color.border.default"], ["border-strong", "color.border.strong"],
  ["focus", "color.border.focus"], ["primary", "color.accent.bg"], ["primary-hover", "color.accent.bg-hover"],
  ["on-primary", "color.fg.on-accent"], ["primary-subtle", "color.accent.subtle"], ["on-primary-subtle", "color.accent.subtle-fg"],
  ["error", "color.danger.fg"], ["error-subtle", "color.danger.subtle"], ["success", "color.success.fg"],
  ["success-subtle", "color.success.subtle"], ["warning", "color.warning.fg"], ["warning-subtle", "color.warning.subtle"],
];
const colorGroup = (tokens) => COLOR_MAP.map(([k, p]) => `    ${k}: ${q(hex(tokens, p))}`).join("\n");

const TYPE_MAP = [["display", "text.display"], ["title", "text.title"], ["heading", "text.heading"], ["body-md", "text.body"],
  ["body-sm", "text.ui"], ["label-md", "text.label"], ["label-sm", "text.caption"], ["code", "text.code"]];
const typo = (name, p) => {
  const v = resolve(light, light.get(p).value);
  const fs = v.fontSize.unit === "rem" ? `${v.fontSize.value * 16}px` : `${v.fontSize.value}${v.fontSize.unit}`;
  return `  ${name}:\n    fontFamily: ${v.fontFamily[0]}\n    fontSize: ${fs}\n    fontWeight: ${v.fontWeight}\n    lineHeight: ${v.lineHeight}\n    letterSpacing: 0px`;
};
const motion = (name, d, e) => {
  const dur = resolve(light, light.get(d).value), ease = resolve(light, light.get(e).value);
  return `  ${name}:\n    duration: ${dur.value}ms\n    delay: 0ms\n    timingFunction: "cubic-bezier(${ease.join(", ")})"`;
};

const frontMatter = () => `---
# GENERATED from tokens/*.tokens.json by scripts/build.mjs. Edit the token files, then run npm run build.
version: alpha
name: hkaiservice
description: Calm, dense, Korean-first UI for AI-assisted services. App shell is sidebar | main | chat.
colors:
  primary: ${q(hex(light, "color.accent.bg"))}
  on-primary: ${q(hex(light, "color.fg.on-accent"))}
  neutral: ${q(hex(light, "color.bg.canvas"))}
  error: ${q(hex(light, "color.danger.fg"))}
  light:
${colorGroup(light)}
  dark:
${colorGroup(dark)}
typography:
${TYPE_MAP.map(([n, p]) => typo(n, p)).join("\n")}
rounded:
${["sm", "md", "lg", "xl", "full"].map((k) => `  ${k}: ${px(light, `radius.${k}`)}`).join("\n")}
spacing:
${["1", "2", "3", "4", "5", "6", "8", "10", "12", "16"].map((k) => `  "${k}": ${px(light, `space.${k}`)}`).join("\n")}
  sidebar-width: ${px(light, "shell.sidebar-width")}
  chat-width: ${px(light, "shell.chat-width")}
  header-height: ${px(light, "shell.header-height")}
  content-max: ${px(light, "shell.content-max")}
motion:
${motion("state-change", "duration.fast", "ease.standard")}
${motion("surface-enter", "duration.slow", "ease.enter")}
${motion("surface-exit", "duration.base", "ease.exit")}
components:
  button-primary:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.md}"
    height: ${px(light, "size.control-md")}
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.light.primary-hover}"
    textColor: "{colors.light.on-primary}"
  button-secondary:
    backgroundColor: "{colors.light.control}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: ${px(light, "size.control-md")}
  input:
    backgroundColor: "{colors.light.field}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: ${px(light, "size.control-md")}
  panel:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  nav-item-selected:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
  message-user:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.lg}"
  message-assistant:
    backgroundColor: "{colors.light.muted}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
${[["app-canvas", "canvas", "on-surface"], ["sidebar", "canvas", "on-surface-muted"], ["help-text", "surface", "on-surface-muted"], ["button-default", "control", "on-surface"], ["field-placeholder", "field", "on-surface-subtle"],
   ["placeholder", "surface", "on-surface-subtle"], ["link", "surface", "primary"], ["badge-danger", "error-subtle", "error"],
   ["badge-success", "success-subtle", "success"], ["badge-warning", "warning-subtle", "warning"]]
  .map(([n, bg, fg]) => `  ${n}:\n    backgroundColor: "{colors.light.${bg}}"\n    textColor: "{colors.light.${fg}}"`).join("\n")}
${[["button-primary", "primary", "on-primary"], ["surface", "surface", "on-surface"], ["sidebar", "canvas", "on-surface-muted"], ["button-default", "control", "on-surface"], ["field-placeholder", "field", "on-surface-subtle"],
   ["placeholder", "surface", "on-surface-subtle"], ["nav-item-selected", "primary-subtle", "on-primary-subtle"],
   ["message-assistant", "muted", "on-surface"], ["badge-danger", "error-subtle", "error"], ["badge-success", "success-subtle", "success"],
   ["badge-warning", "warning-subtle", "warning"], ["app-canvas", "canvas", "on-surface"]]
  .map(([n, bg, fg]) => `  ${n}-dark:\n    backgroundColor: "{colors.dark.${bg}}"\n    textColor: "{colors.dark.${fg}}"`).join("\n")}
---`;


function region(text, name, body) {
  const re = new RegExp(`<!-- hk:${name}:start -->[^]*?<!-- hk:${name}:end -->`);
  if (!re.test(text)) throw new Error(`DESIGN.md is missing the hk:${name} region`);
  return text.replace(re, `<!-- hk:${name}:start -->\n${body}\n<!-- hk:${name}:end -->`);
}

export function designMd() {
  const design = src("DESIGN.md");
  const fm = /^---\n(?:[^]*?\n)?---/;
  if (!fm.test(design)) throw new Error("DESIGN.md must start with a --- front matter block");
  const colorTable = ["| DESIGN.md key (`colors.light.*` / `colors.dark.*`) | CSS variable |", "| --- | --- |",
    ...COLOR_MAP.map(([k, p]) => `| \`${k}\` | \`var(${cssVar(p)})\` |`)].join("\n");
  const typeTable = ["| DESIGN.md key (`typography.*`) | CSS (use as `font:` shorthand) |", "| --- | --- |",
    ...TYPE_MAP.map(([k, p]) => `| \`${k}\` | \`font: var(${cssVar(p)})\` |`)].join("\n");
  const accentTable = ["| `data-accent` | Light primary | Dark primary | Use |", "| --- | --- | --- | --- |",
    ...ACCENTS.map((n) => `| \`${n}\`${n === DEFAULT_ACCENT ? " (default)" : ""} | ${hex(themeMaps[n].light, "color.accent.bg")} | ${hex(themeMaps[n].dark, "color.accent.bg")} | ${accentDescription(n)} |`)].join("\n");
  const iconIds = [...src("examples/icons.svg").matchAll(/<symbol id="i-([a-z0-9-]+)"/g)].map((m) => `\`${m[1]}\``);
  let out = design.replace(fm, frontMatter());
  out = region(out, "color-map", colorTable);
  out = region(out, "type-map", typeTable);
  out = region(out, "accent-list", accentTable);
  out = region(out, "icon-list", `Available icons (\`<use href="#i-NAME"/>\`): ${iconIds.join(", ")}.`);
  return out;
}
