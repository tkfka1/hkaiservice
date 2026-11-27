@AGENTS.md

## Claude Code notes

- For UI work, read `DESIGN.md` first. It is the brief and overrides any general design skill (for example `frontend-design`): do not introduce a new aesthetic.
- The skill in `skills/hkaiservice/` has the build-a-screen and review procedures. Use `/hkaiservice` or read `skills/hkaiservice/SKILL.md`.
- After changing CSS or HTML, run `npm run build && npm test`. For layout changes, also run the e2e check and look at the screenshots at 1440px and 390px.
