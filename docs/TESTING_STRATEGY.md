# Testing Strategy

This repository distinguishes strictly between three validation tiers and never reports a lower tier as a higher one.

## 1. Static & Schema Validation (Automated in `npm run validate`)

| Suite | Script | What It Verifies |
|---|---|---|
| Skills | `tests/validate-skills.js` | `skill.schema.json`, folder/name match, duplicate names, broken relative links, stray `.md` files, progressive-disclosure & tag advisories |
| MCPs | `tests/validate-mcps.js` | `mcp.schema.json`, folder/name match, duplicate names, secret-free CLI `args` |
| Subagents | `tests/validate-agents.js` | `agent.schema.json` on both `agent.json` & `AGENT.md`, parity between the two, folder/name match, uniqueness |
| Rules | `tests/validate-rules.js` | `rule.schema.json`, filename/name match, duplicate names, non-empty body |
| Plugins | `tests/validate-plugins.js` | `plugin.schema.json`, folder/name match, duplicate names, **100% disk resolution** of every referenced skill/MCP/agent/rule |
| Ecosystem | `tests/validate-ecosystem.js` | Secret scan, `docs/*.json` count parity, `docs/index.html` inline JS (`vm.Script`) + single markers + baseline a11y, `README.md` coverage, installer syntax checks |

## 2. Simulated / Script Tests
- Catalogue generation (`npm run generate`) validates inline `<script>` blocks via Node's `vm.Script`.
- PowerShell installer syntax checked via `[System.Management.Automation.Language.Parser]::ParseFile`.
- Bash installer syntax checked via `bash -n scripts/install.sh` (in CI and whenever `bash` is on `PATH`).

## 3. Live Integration Tests (Manual / Opt-In)
- Connecting live MCP servers (`stripe`, `supabase`, `postgres`, `redis`, `github`, `cloudflare`, `sentry`, `linear`) requires user credentials and external services and is **not** executed in CI.
- Live browser rendering, keyboard navigation, and screen-reader verification of `docs/index.html` should be performed manually or with Playwright/Chrome DevTools MCP before major releases.
