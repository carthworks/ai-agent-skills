# Validation Report

- **Date**: `2026-12-19`
- **Command Executed**: `npm run build` (`node tests/validate-all.js && node scripts/generate-catalogue.js`)
- **Runtime**: Node.js `v22.16.0` on Windows + PowerShell 5.1 (with `bash` available on `PATH`)
- **Final Exit Code**: `0`

## 1. Static, Schema & Script Validation (Executed)

| Suite / Check | Tier | Result | Count |
|---|---|---|---|
| `tests/validate-skills.js` | Static / Schema / Links | **PASS** | `22 / 22` (0 advisories) |
| `tests/validate-mcps.js` | Static / Schema / Secret Args | **PASS** | `12 / 12` |
| `tests/validate-agents.js` | Static / Schema / Parity | **PASS** | `6 / 6` |
| `tests/validate-rules.js` | Static / Schema | **PASS** | `5 / 5` |
| `tests/validate-plugins.js` | Static / Schema / Dependency Disk Check | **PASS** | `3 / 3` |
| `tests/validate-ecosystem.js` | Static / Secret Scan / Parity / A11y / Syntax | **PASS** | `7 / 7` |
| `scripts/generate-catalogue.js` | Build + `vm.Script` inline JS verification | **PASS** | 5 JSONs + `docs/index.html` |
| `scripts/install.ps1` | PowerShell AST Parser | **PASS** | 0 parse errors |
| `scripts/install.sh` | `bash -n` Syntax Check | **PASS** | 0 syntax errors |

*(Note: An initial `npm run build` run caught a Windows backslash stripping bug in `validate-ecosystem.js`'s `bash -n` call; switching to relative POSIX path `'scripts/install.sh'` with `cwd: ROOT` resolved it.)*

## 2. Live Integration Tests (Not Executed Here)

The following require external credentials, Docker daemon, browser automation, or third-party IDEs and are **NOT VERIFIED** in this environment:
- Live execution of all 12 MCP servers (`fetch`, `stripe`, `chrome-devtools`, `playwright`, `postgres`, `redis`, `supabase`, `cloudflare`, `docker`, `github`, `linear`, `sentry`).
- Live end-to-end download runs of `scripts/install.sh` and `scripts/install.ps1` against remote GitHub archive URLs.
- Live rendered browser accessibility/visual audit (axe/Lighthouse/keyboard/screen-reader) on `docs/index.html`.
- Live skill/agent/rule activation inside Cursor, Claude Code, Claude Desktop, and VS Code-based agents.
