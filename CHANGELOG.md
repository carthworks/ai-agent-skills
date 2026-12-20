# Changelog

All notable changes to `ai-agent-skills` (Developer Agent Stack) are documented in this file. Dates reflect verified local Git commits.

## [Unreleased]
### Added
- `skills/web/handcrafted-web-design/` (total `29` skills): optimized art-direction & handcrafted web design skill with 3 references (`design-principles.md`, `pattern-library.md`, `quality-checklist.md`) and 1 discovery brief template (`templates/project-brief.md`); added `templates` to `ALLOWED_SUBDIRS` in `tests/validate-skills.js`.
- 6 new skills (total `28`): `auth-and-session-security` (`safety`), `database-migrations-safety` (`data`), `github-actions-security` (`devops`), `observability-and-logging` (`devops`), `kubernetes-hardening` (`devops`), and `python-modern-tooling` (`python`).
- 2 runnable zero-dependency helper scripts: `skills/safety/env-secret-safety/scripts/check-env-hygiene.js` and `skills/typescript/typescript-strict-mode/scripts/check-tsconfig.js`.
- 3 new composite plugins (total `6`): `ai-security-pack`, `vibe-coding-pack`, and `backend-api-pack`.
- Redesigned `docs/index.html` top bar (single-row horizontal pill navigation + compact icon theme switcher + Docs/MCP Guide links), slim 316px sidebar with vertical category menu & live counts, sticky search bar (`/` shortcut + clear button), result count pill, and rule priority pills.
- `skills/vibe-code/vibe-coding-documentation/` (converted from stray file into schema-compliant folder with 2 reference files).
- `rule.schema.json` and `tests/validate-rules.js` for behavioral rule validation.
- `tests/validate-ecosystem.js` covering secret hygiene scan, `docs/*.json` parity, `docs/index.html` JS (`vm.Script`) & baseline a11y, `README.md` coverage, and installer syntax checks.
- Progressive disclosure `references/` directories for `ai-security-quality-checks` (3), `web-trust-and-compliance` (3), `vibe-coding-documentation` (2), and `vibe-ui-delight` (1).
- Dynamic catalogue discovery and `--list`, `--dry-run`, `--with-deps`, `--uninstall`, and `--target-dir` flags in `scripts/install.sh` and `scripts/install.ps1`.
- Complete documentation & governance suite (`docs/*.md`) and audit reports (`reports/*.md`).
- `referencesCount` field in `docs/skills.json` and `📚 N ref(s)` badges in `docs/index.html`.
- `vm.Script` inline script validation and automatic `#stat-*` / `#count-*` synchronization in `scripts/generate-catalogue.js`.

### Security
- Pinned exact published versions across all 12 MCP configs (`pkg@x.y.z` for `npx`, `pkg==x.y.z` for `uvx`, `:v2.4.1` for Docker `github-mcp-server`) and added strict CI enforcement in `tests/validate-mcps.js` rejecting `@latest` and unpinned references.

### Changed
- Optimized and fixed all 22 skills (bumped modified skills to `v1.1`): achieved `22/22` `metadata.tags` and negative triggers, removed Quick Install banners, fixed Python/TS/Next.js/RFC/Docker/Git/AI-security bugs.
- Modernized MCP servers (`v1.1`): `playwright` → `@playwright/mcp@latest`, `github` → sandboxed Docker `ghcr.io/github/github-mcp-server`, `supabase` → `@supabase/mcp-server-supabase@latest --read-only`, `docker` → `uvx mcp-server-docker`, fixed `chrome-devtools` `officialUrl`, removed hardcoded/CLI secrets from `sentry`, `postgres`, and `redis`.
- Enhanced all 3 subagents (`v1.1`) with skill/MCP dependencies, delegation boundaries, approval gates, and honest completion criteria.
- Upgraded all 5 behavioral rules (`v1.1`) with `priority`, `scope`, precedence rules, and cross-skill alignment.
- Upgraded all 3 plugins (`v1.1`) with workflow, env var, security boundary, and `--with-deps` install documentation; synced `.agents/plugins/fullstack-quality-pack/`.
- Upgraded `docs/index.html` with `formatVersion()` (fixing `vv1` bug), ARIA roles, Escape-to-close modal, `prefers-reduced-motion`, clipboard error fallbacks, escaped filter labels, and updated MCP Guide commands.
- Tightened `.github/workflows/pages.yml` (`contents: read`) and streamlined `.github/workflows/validate.yml` on Node 22.

### Fixed
- Resolved `Uncaught SyntaxError: Unexpected token ']'` and duplicated blocks in `docs/index.html`.
- Removed stale `.agents/skills/production-web-app-launch/production-web-app-launch-SKILL.md` and `.agents/skills/production-web-app-launch/references/qa-secured-system.md.txt`.

## Historical Commits (verified from `git log`)
- **2026-12-19 (`ab680c0`, `4e86907`, `ec6cbcc`)**: Catalogue generation script, docs JSON endpoints, and initial `vibe-coding-documentation` skill addition.
- **2026-10-06 (`56afcf7`, `740a906`, `3813151`)**: LinkedIn poster, `anti-bloat-and-modularity` rule, `git-vibe-checkpoint`, `living-blueprint-tracker`, `vibe-ui-delight`, and `fullstack-refactor-and-audit`.
- **2026-09-22 (`570292b`, `a3d5958`)**: Landing page, funding config, and 6 `ai-security` skills.
- **2026-09-12 – 2026-09-14 (`71f6a72` – `19b6749`)**: Cross-platform installers, interactive marketplace portal, and `developer-console-signature` skill.
