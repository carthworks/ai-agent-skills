# Stack Audit Report — Developer Agent Stack

- **Repository**: `https://github.com/carthworks/ai-agent-skills`
- **Marketplace URL**: `https://carthworks.github.io/ai-agent-skills/`
- **Audit Date**: `2026-12-19`
- **Branch / Latest Pre-Audit Local Commit**: `main` / `ab680c0` (2026-12-19)
- **Last Push Date**: `Not available from local Git metadata`
- **Owner / Team**: `Karthikeyan T (@carthworks)` (from repository `README.md`)

## 1. Executive Summary

A full five-pillar audit and remediation pass was executed across **22 skills**, **12 MCP definitions**, **3 specialist subagents**, **5 behavioral rules**, **3 composite plugins**, **2 cross-platform installers**, **6 validation suites**, **2 GitHub Actions workflows**, and the **static marketplace website** (`docs/index.html`).

All identified static, schema, security-hygiene, configuration-drift, accessibility, and progressive-disclosure defects were remediated. No external MCP servers were live-executed against real credentials; those remain honestly flagged as schema-verified / live-unverified.

## 2. Key Findings & Remediations

| Area | Finding | Remediation | Status |
|---|---|---|---|
| **Skills** | 4 oversized single-file skills (`73.3 KB` combined); stray `vibe-coding-documentation-skill.md`; missing tags/negative triggers; code/security bugs (Python `SyntaxError`, path traversal `startswith`, shell allowlist gap, SQL guard gaps, nested-tag injection bypass, Next.js 15 caching, `PATCH` idempotency, Husky v8, `CrossEncoder` uncached, recursive retry prompt growth, `(data as any)`, missing OWASP LLM03/04/07/09, missing Vibe UI Pillar 5) | Refactored 4 skills to progressive `references/`; fixed all technical/security bugs; achieved `22/22` tags + negative triggers; removed Quick Install banners | **VERIFIED (static)** |
| **MCPs** | Deprecated `@modelcontextprotocol/server-puppeteer` (`playwright`), deprecated `@modelcontextprotocol/server-github` (`github`), nonexistent `@modelcontextprotocol/server-docker` (`docker`), wrong Supabase package (`@supabase/mcp-server`), wrong `chrome-devtools` URL, `--auth-token` in Sentry CLI `args`, literal `user:password@localhost` in Postgres/Redis `args` | Migrated to `@playwright/mcp@latest`, sandboxed Docker `ghcr.io/github/github-mcp-server`, `uvx mcp-server-docker`, `@supabase/mcp-server-supabase@latest --read-only`, fixed `chrome-devtools` URL, removed secret CLI args & literal credentials | **VERIFIED (schema); live UNVERIFIED** |
| **Subagents** | Missing skill/MCP dependencies, delegation boundaries, approval gates, and completion criteria; weak `AGENT.md` validation | Added full operational sections to all 3 `AGENT.md` files; synced `agent.json` & `AGENT.md` at `v1.1`; added parity checks in `validate-agents.js` | **VERIFIED (static)** |
| **Rules** | No `rule.schema.json` or validator; `.gitignore` drift vs `env-secret-safety`; `@ts-ignore` vs `@ts-expect-error`; missing precedence/scope; IDE-specific tool names | Added `rule.schema.json` & `validate-rules.js`; added `priority` (`critical`/`high`/`medium`) & `scope`; aligned rules with sibling skills | **VERIFIED (static)** |
| **Plugins** | `validate-plugins.js` never verified referenced paths; `fullstack-quality-pack/README.md` omitted `fullstack-refactor-and-audit`; missing workflow/env/security docs; stray `.agents/skills/production-web-app-launch/references/qa-secured-system.md.txt` | Updated all 3 plugin READMEs & bumped to `v1.1`; synced `.agents/plugins/fullstack-quality-pack/`; deleted stray `.txt` file; enforced disk path checks in `validate-plugins.js` | **VERIFIED (static)** |
| **Installers** | Hardcoded 11/22 skills & 4/5 rules; no plugin dependency resolution, preview, uninstall, list, or custom target dir | Rewrote `install.sh` & `install.ps1` with dynamic discovery, `--list`, `--dry-run`, `--with-deps`, `--uninstall`, `--target-dir`, prerequisite checks, preserving legacy aliases | **PS1 AST VERIFIED; bash pending** |
| **Website** | Duplicated lines causing JS `SyntaxError`; `vv1` double-`v` bug; stale console counts; `javascript:void(0)`; outdated MCP modal commands; missing ARIA/Escape/reduced-motion/error-handling; unescaped filter label | Restored clean markup; fixed `formatVersion()`, `refsBadge`, dynamic counts, `vm.Script` gate, ARIA tablist/dialog/live region, Escape close, `prefers-reduced-motion`, clipboard `.catch()` | **VERIFIED (static + `vm.Script`)** |
| **CI/CD** | `validate.yml` redundant loop & Node 20; `pages.yml` granted `contents: write` | Upgraded both workflows to Node 22; tightened `pages.yml` to `contents: read`; streamlined `validate.yml` with `bash -n` and `npm run generate` | **VERIFIED (YAML review)** |

## 3. Unresolved Issues & Follow-Ups

- **New Plugin Opportunity**: Consider adding `plugins/ai-security-pack` bundling the 6 `ai-security` skills + `security-auditor` + `security-and-secret-hygiene`.
- **Live MCP Smoke Tests**: Remote MCP servers (`stripe`, `supabase`, `postgres`, `redis`, `github`, `cloudflare`, `sentry`, `linear`) and third-party IDE adapters (Cursor, Claude Code, Claude Desktop) require live credentials/environments and remain unverified end-to-end.
- **Git Tags & Releases**: No Git tags exist yet; recommend tagging `v1.1.0` after maintainer review.
- **Third-Party Browser Warnings**: Console messages such as `TrustLens content script loaded` and `chrome-extension://.../AdobeClean-*.otf` originate from local Chrome extensions, not this repository.
