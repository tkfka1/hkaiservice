# 01: Documenting and packaging hkaiservice for AI coding agents

Researched 2026-11-28. Scope: how to write and ship a design system (DS) so Claude Code, Cursor, Codex and similar agents use it correctly and don't drift into generic "AI-looking" UI.

## Recommendations

1. **Write for two audiences.** Agents editing *this repo* read the repo's `AGENTS.md`/`CLAUDE.md`. Agents in *consumer apps* never see those files. They need things we ship: `DESIGN.md`, an installable skill, and a short snippet for the app's own `AGENTS.md`. The current `CLAUDE.md` mixes both jobs.
2. **Make `DESIGN.md` (Google format) the canonical spec.** It is an open spec (Apache 2.0, April 2026) with a linter, a diff tool and exporters (Tailwind v3/v4, W3C DTCG). Agent tooling already reads it: shadcn's skill triggers on "applying a DESIGN.md", Impeccable writes one, and 36,906 DESIGN.md files exist on GitHub.
3. **Put a small index in always-loaded context, and keep the details in files.** In Vercel's evals, an 8 KB docs index inside `AGENTS.md` scored 100%. A skill scored 53% (the same as no docs) because agents didn't invoke it in 56% of cases. A skill plus an explicit instruction scored 79%.
4. **Still ship a skill.** Use it for procedures ("build a new screen", "add a component", "review against the DS"), for anti-slop rules, and for tools whose `AGENTS.md` users won't edit. Make the skill reachable from the always-on index.
5. **Keep always-on files short and non-obvious.** Anthropic targets under 200 lines per `CLAUDE.md`. Codex stops reading project docs at 32 KiB in total. The ETH study found that repo overviews don't help and that context files add over 20% cost. Instructions in those files *are* followed, so write rules and conventions and leave out tours of the codebase.
6. **Give a specific ban list and a specific default for every axis.** "Make it look good" doesn't work. "No gradients; primary color only on the one primary action" does. A pinned DS removes the freedom agents would otherwise fill with defaults.
7. **Enforce with tools, because prose is only advice.** Anthropic says CLAUDE.md "isn't enforced configuration" and recommends hooks for hard limits. Add a linter for raw values, a hook that runs it, `design.md lint` in CI, and a screenshot check.

## What the evidence says

| Finding | Source | Implication |
|---|---|---|
| Docs index in AGENTS.md: 100% pass rate. Skill (default): 53%, the same as baseline. Skill plus "use it" instruction: 79%. Index compressed from 40 KB to 8 KB with no loss. | Vercel, Jan 2026 | Always-on index pointing to files. Phrase it "explore the project first, then read the docs". "MUST read docs first" made agents miss project context. |
| Context files didn't raise task success and added over 20% cost. Agents followed the instructions, but repo overviews didn't help. Human-written files did 7 points better than LLM-generated ones. | Gloaguen et al., ETH/LogicStar, arXiv 2602.11988 | Hand-write the file. Include only non-standard conventions. No architecture tours. |
| CLAUDE.md: aim under 200 lines. `@path` imports don't reduce context cost. Path-scoped rules in `.claude/rules/` load only on matching files. Claude Code now reads `AGENTS.md` when no CLAUDE.md exists (v2.1.277+). | code.claude.com/docs/en/memory | One canonical `AGENTS.md` plus `CLAUDE.md` = `@AGENTS.md`. Works on old and new versions. |
| SKILL.md: only name and description stay in context. Body under 500 lines. Claude Code truncates description + `when_to_use` at 1,536 chars. The Agent Skills spec caps `description` at 1,024 chars and `name` at 64 lowercase-hyphen chars that must match the folder. | code.claude.com/docs/en/skills, agentskills.io | Front-load trigger words. Put long material in `references/`. |
| Codex joins AGENTS.md files from root to cwd and stops at 32 KiB (`project_doc_max_bytes`). | developers.openai.com/codex | Hard size budget for the snippet consumers paste. |
| Cursor reads `.cursor/rules/*.mdc` (`description`/`globs`/`alwaysApply`) and also plain `AGENTS.md`. | cursor.com/docs/rules | AGENTS.md covers Cursor. Ship an optional `.mdc` file for glob-scoped CSS rules. |

## Proposed repo layout

```
AGENTS.md                  # contributor rules for THIS repo (<150 lines)
CLAUDE.md                  # one line: @AGENTS.md (+ Claude-only notes)
DESIGN.md                  # canonical DS spec: YAML tokens + prose (Google format)
tokens.css                 # generated from (or checked against) DESIGN.md
hkaiservice.css            # shell + components
docs/
  shell.md                 # app-shell contract: regions, breakpoints, ARIA
  components/<name>.md     # one file per component: when to use, markup, states, don'ts
  patterns/<name>.md       # page recipes: list+detail, settings, empty state, chat
examples/
  shell.html               # canonical shell (today's index.html)
  <pattern>.html           # one concept per file, real content
agents/
  AGENTS.snippet.md        # compressed index consumers paste into their AGENTS.md
  cursor/hkaiservice.mdc   # optional Cursor rule (globs: **/*.{css,html,tsx})
skills/hkaiservice/
  SKILL.md                 # procedures + hard rules, links to references
  references/anti-patterns.md
  references/review-checklist.md
llms.txt                   # index of docs/*.md for agents fetching from GitHub/site
```

Make the skill installable with `npx skills add <owner>/hkaiservice` (skills.sh). Optionally also package it as a Claude Code plugin marketplace entry.

## File contents

### AGENTS.md (this repo) and CLAUDE.md
- Content: commands (lint, build tokens, preview), the rule "edit DESIGN.md first, then regenerate tokens.css", naming (`--hk-*`, `.hk-*`, BEM modifiers), and what must not change (shell structure). Leave out a directory tour.
- Write each rule so it can be checked. "Never hardcode a hex color outside tokens.css" works. "Keep styles consistent" doesn't.
- `CLAUDE.md` contains `@AGENTS.md`. Claude Code doesn't read AGENTS.md twice when both are present.

### DESIGN.md (canonical spec)
Use the spec's section order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion, Voice & Content Strategy, Components, Do's and Don'ts. Put tokens in YAML front matter or in per-section ```yaml blocks. Each top-level key may appear only once. Add an `## App Shell` section after Layout; the spec keeps unknown sections. Example:

```yaml
---
version: alpha
name: hkaiservice
description: Calm, dense workspace UI for AI-assisted apps. Sidebar | main | chat.
colors:
  primary: "#2F5BEA"          # placeholder values; real ones come from tokens.css
  on-primary: "#FFFFFF"
  light: { surface: "#FFFFFF", on-surface: "#16181D", border: "#E3E5EA" }
  dark:  { surface: "#14161A", on-surface: "#E7E9EE", border: "#2A2D34" }
spacing: { 1: 4px, 2: 8px, 3: 12px, 4: 16px, 6: 24px, 8: 32px }
rounded: { sm: 4px, md: 8px, lg: 12px }
motion:
  state-change:  { duration: 100ms, timingFunction: ease-out }
  surface-enter: { duration: 200ms, timingFunction: "cubic-bezier(0.2,0,0,1)" }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}" }
---
```

- Prose explains *why* and *when*. The tokens are the normative values. Link component files with spec `@`-references, for example `` `@docs/components/button.md` `` and `` `@examples/shell.html#chat` ``.
- Fill in **Voice & Content Strategy**: sentence case, verb-first button labels ("Save changes", not "Submit"), error text that states what failed and the next step, and empty states with one action.
- **Naming trade-off:** `design.md export --format css-tailwind` emits `--color-*`/`--spacing-*`, not `--hk-*`. Either (a) write a small generator from the parsed tree (`lint()` returns `designSystem`) to `--hk-*`, or (b) keep tokens.css hand-written and add a CI check that every DESIGN.md token has a matching `--hk-` variable. Option (a) prevents drift; option (b) needs no build step.

### App-shell contract (docs/shell.md, summarized in DESIGN.md)
The shell is what makes hkaiservice different from other systems, so specify it like an API:
- Regions and landmarks: `<nav class="hk-sidebar" aria-label="Main">`, `<main class="hk-main">`, `<aside class="hk-chat" aria-label="Assistant">`. Exactly one of each per page.
- Breakpoint 900px. Below it: a hamburger button (top-left, `aria-expanded`, `aria-controls`) opens the sidebar as a drawer (focus trap, Esc closes, scrim), and chat docks at the bottom with height `--hk-chat-h-mobile`.
- What goes where: navigation only in the sidebar. Page content only inside `.hk-content`. Chat UI only in `.hk-chat`. Agents must not add a top navbar, a footer, or a second chat surface.
- Include an ASCII wireframe for both layouts. The frontend-design skill itself uses ASCII wireframes for layout planning.

### Component docs (docs/components/*.md)
Use one fixed template so agents can scan it: **Use when / Don't use when** (name the alternative component) → **Markup** (copy-paste HTML) → **Variants and states** (hover, focus, disabled, loading, error) → **A11y** → **Incorrect / Correct** pairs. The pairs follow shadcn's skill, whose rule files are made of Incorrect/Correct code examples. Storybook's AI guidance makes the same points: one concept per example, and say *why* to use it. Agents that can read the API don't invent props like `size="xl"`.

### Consumer snippet (agents/AGENTS.snippet.md)
Keep it under about 40 lines and 4 KB. Vercel-style compressed index:

```
[hkaiservice DS]|root: ./node_modules/hkaiservice  (or vendored path)
|Explore the project first, then read DESIGN.md and the relevant docs/components/*.md before writing UI. Prefer these files over memory.
|spec: DESIGN.md | tokens: tokens.css (--hk-*) | shell: docs/shell.md | examples:{shell.html,settings.html,list-detail.html}
|components:{button,card,input,badge,nav-item,msg,...}.md | patterns:{empty-state,settings,list-detail}.md
|HARD RULES: only var(--hk-*) for color/space/type/radius/shadow; keep the sidebar|main|chat shell; no gradients, emoji icons, nested cards.
|Procedures and review checklist: skill "hkaiservice" (/hkaiservice).
```

### Skill (skills/hkaiservice/SKILL.md)

```yaml
---
name: hkaiservice
description: Builds and reviews UI with the hkaiservice design system (tokens --hk-*, classes .hk-*, sidebar|main|chat app shell). Use when creating pages, screens, components, forms, dashboards, chat UI, or styling/CSS/HTML in a project that uses hkaiservice, or when asked to check UI against the design system.
license: Apache-2.0
---
```
- Body under 300 lines: (1) a workflow: read DESIGN.md → pick a pattern from examples → reuse `.hk-*` classes → add tokens only via DESIGN.md → screenshot desktop at 1280px and mobile at 390px → run the checklist. (2) Hard rules with links to `references/`. (3) The anti-pattern list.
- Stay within the six fields of the Agent Skills spec so the skill loads in Claude.ai, the API and other tools. Claude Code extensions (`paths`, `allowed-tools`, ``!`cmd` `` injection) are optional extras. shadcn's skill uses ``!`npx shadcn info --json` `` to inject live project state. We could do the same with a small `hk info` script that lists the installed version and components.

### llms.txt
Follow llmstxt.org v2: H1, a blockquote summary, then H2 file lists linking to `.md` files. Put install and "when NOT to use" in the first 10 lines, for example "plain HTML/CSS; not a React component library; not for marketing landing pages" (advice from HextaUI's registry write-up). Optionally add `llms-full.txt` with everything concatenated.

## Rules against AI-generic output

Why it happens: Anthropic calls it "distributional convergence". Without direction, the model samples the most common choices in its training data: Inter, a purple gradient on white, minimal motion. Common tells, combined from Anthropic's frontend-design skill, Impeccable, and community lists:
- Purple/indigo-to-blue gradients, gradient text, glow and glassmorphism used as decoration.
- "Card soup": every section in an identical rounded card with the same radius and an `rgba(0,0,0,.1)` shadow. Cards nested in cards.
- Emoji as icons. A rounded-square icon tile above every heading.
- Template chrome: ALL-CAPS tracked eyebrow labels, `A · B · C` meta strings, a `→` appended to buttons, 01/02/03 numbering on content that isn't a sequence, one word in a headline highlighted.
- A centered hero, then three feature cards, then a CTA, even inside apps. Fade-and-slide-up on every section.
- Gray text on colored backgrounds. Default Tailwind blue/indigo. Vague marketing copy, "Submit" buttons.
- Anthropic's newer list adds the "tasteful" defaults: cream `#F4F1EA` with terracotta `#D97757` (Claude's own accent), near-black with one acid-green accent, and the broadsheet/hairline look.

A pinned DS answers each of these with a default. Proposed `## Do's and Don'ts` content:

```markdown
- Do use only `var(--hk-*)` values. If a value is missing, add a token to DESIGN.md; never inline hex/px.
- Do use `--hk-color-primary` only for the single main action in a view and for focus rings. Never as a background wash.
- Don't use gradients (backgrounds, text, borders), glow, blur/glass, or decorative shadows.
- Do use cards only for repeated items of the same type (list rows, results). Don't wrap page sections in cards; never nest cards.
- Don't use emoji as icons or in UI copy. Use the bundled icon set at `--hk-icon-*` sizes; icon-only buttons need `aria-label`.
- Don't add hero sections, feature grids, testimonials or marketing CTAs inside the app shell.
- Don't use ALL-CAPS labels, eyebrows above headings, "→" in button text, or numbered markers for non-sequences.
- Do write sentence case, verb-first labels ("Create project"), and errors that state what failed and what to do.
- Don't animate on page load. Motion only answers user actions, using `motion.state-change`/`surface-enter`; honor prefers-reduced-motion.
- Do keep density: body text `--hk-text-md`, 8px rhythm; no oversized headings in app screens.
```

**Conflict to note:** Anthropic's `frontend-design` skill tells the agent to take aesthetic risks and avoid defaults. It also says that a brief which pins a direction wins. State it in DESIGN.md's Overview and in the skill: "This design system is the brief. Don't introduce a new aesthetic direction." Without that line, an installed frontend-design skill may pull agents away from the DS.

## Enforcement and verification
- **Lint raw values:** use Stylelint with `color-no-hex` and a `declaration-property-value-allowed-list` that requires `var(--hk-` for color, spacing, radius and font-size outside `tokens.css`. Run `design.md lint` (broken refs, WCAG contrast, orphaned tokens) and `design.md diff` in CI.
- **Hooks:** add a Claude Code PostToolUse hook on Edit/Write for `*.css|*.html` that runs the linter and returns findings to the agent. Impeccable does the same with its detector, and its `npx impeccable detect --sarif` (62 deterministic rules, no LLM) could run as an optional CI job.
- **Visual check:** the skill requires screenshots at 1280px and 390px, as frontend-design recommends ("a picture is worth 1000 tokens").
- **Evals (cheap):** keep 10 to 15 prompts such as "settings page", "empty inbox", "data table with filters" and "chat with tool output". Run them in a fresh consumer project three ways: snippet only, skill only, nothing. Grep the output for raw hex, `linear-gradient`, emoji, and nested `.hk-card`. Vercel and HextaUI both recommend testing with real agents in a clean project.

## Optional channels (later)

| Channel | Fit for hkaiservice today | Note |
|---|---|---|
| shadcn registry (`registry.json`, GitHub registries) | Medium | Works without React. `registry:theme`/`registry:base` for tokens, `registry:file` with `target` for CSS. Users get `npx shadcn add @hk/shell`, and the shadcn MCP server can search it. Use full-URL `registryDependencies`. |
| Storybook MCP (`@storybook/addon-mcp`) | Low | The docs toolset needs a components manifest: React, Angular-Vite and Vue3-Vite only. A plain HTML/CSS system gets no docs tools. Revisit if we ship React components. |
| Figma MCP | Only if a Figma library exists | `create_design_system_rules` prompt generates a rules file. Code Connect maps Figma components to code. |
| Own MCP server | Low | HextaUI runs a read-only, no-key MCP (`search_docs`, `get_component`...). Overkill until docs are large. |

## Trade-offs

| Choice | Pro | Con |
|---|---|---|
| Always-on snippet vs skill only | Snippet is always present (100% vs 53–79% in Vercel evals) | Costs tokens every turn; must stay small; consumers must paste it |
| DESIGN.md as source of truth | Open spec, linter, exporters, agents already know it | Format is `alpha` and may change; export naming ≠ `--hk-*` |
| One big DESIGN.md vs many docs files | One file is easy to copy | Large files lower adherence; split details into `docs/` linked by `@`-refs |
| Strict ban list | Removes the most common tells | Over-broad bans ("never use cards") break legit cases; scope each ban (e.g. "only for repeated items") |
| Hooks/linters | Real enforcement | Tool-specific setup; hooks are Claude Code/Cursor/Codex-specific |

## Open questions for the team
- Should the CSS stay framework-free, or should we also ship React wrappers? This decides whether Storybook MCP and the shadcn registry are worth doing.
- Icon set: choose one (e.g. Lucide) and document it. Otherwise agents use emoji.
- Should `tokens.css` be generated from DESIGN.md or hand-written and checked against it?

## Sources
- Google DESIGN.md spec: https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
- Google DESIGN.md README, CLI (lint/diff/export/spec): https://github.com/google-labs-code/design.md
- DesignSpecs dataset, 36,906 DESIGN.md files (arXiv 2611.17713): https://arxiv.org/abs/2611.17713
- VoltAgent awesome-design-md: https://github.com/VoltAgent/awesome-design-md
- awesome-design-md-jp (CJK typography extension): https://github.com/kzhrknt/awesome-design-md-jp
- Claude Code memory / CLAUDE.md / AGENTS.md / rules: https://code.claude.com/docs/en/memory
- Claude Code skills (frontmatter, 500-line, 1,536-char limits): https://code.claude.com/docs/en/skills
- Agent Skills open spec: https://agentskills.io/specification
- Anthropic frontend-design skill: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md
- Anthropic, "Improving frontend design through Skills": https://claude.com/resources/articles/improving-frontend-design-through-skills
- Vercel, "AGENTS.md outperforms skills in our agent evals": https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals
- Gloaguen et al., "Evaluating AGENTS.md" (arXiv 2602.11988): https://arxiv.org/abs/2602.11988
- Two-agent ablation of context files (arXiv 2607.27250): https://arxiv.org/abs/2607.27250
- OpenAI Codex AGENTS.md guide (32 KiB cap): https://developers.openai.com/codex/guides/agents-md
- Cursor rules: https://cursor.com/docs/rules
- llms.txt v2 proposal: https://llmstxt.org/
- shadcn skill (rules with Incorrect/Correct pairs): https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md
- shadcn skills / MCP / registry-item docs: https://ui.shadcn.com/docs/skills · https://ui.shadcn.com/docs/mcp · https://ui.shadcn.com/docs/registry/registry-item-json
- HextaUI, agent-ready shadcn registry: https://hextaui.com/blog/agent-ready-shadcn-registry
- Storybook MCP overview and AI best practices: https://storybook.js.org/docs/ai/mcp/overview · https://storybook.js.org/docs/ai/best-practices
- Figma MCP tools and prompts: https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/
- Figma Code Connect integration: https://developers.figma.com/docs/figma-mcp-server/code-connect-integration/
- Impeccable (anti-pattern detector, PRODUCT.md/DESIGN.md): https://github.com/pbakaus/impeccable
- AI-slop fingerprint write-up: https://thomas-wiegold.com/blog/claude-code-frontend-design-plugin/
