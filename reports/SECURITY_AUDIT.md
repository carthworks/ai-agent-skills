# Security Audit Report

- **Date**: `2026-12-19`
- **Scope**: All 22 skills, 12 MCP definitions, 3 subagents, 5 rules, 3 plugins, 2 installers, `docs/index.html`, and GitHub Actions workflows.

## Remediated Vulnerabilities & Hardening

| ID | Severity | Location | Finding | Fix Applied |
|---|---|---|---|---|
| SEC-01 | HIGH | `skills/ai-security/agent-tool-guardrails/SKILL.md` | `str(target).startswith(str(WORKSPACE_ROOT))` allowed sibling-prefix traversal (`/app/workspace-evil`) | Replaced with `target.is_relative_to(WORKSPACE_ROOT)` |
| SEC-02 | HIGH | `skills/ai-security/agent-tool-guardrails/SKILL.md` | Shell allowlist `pytest: []` allowed arbitrary flags; broken `"run build"` check | Switched to exact tuple allowlist `ALLOWED_COMMANDS` |
| SEC-03 | HIGH | `skills/ai-security/agent-tool-guardrails/SKILL.md` | SQL guard blocked DDL only, omitting `UPDATE`/`DELETE`/`INSERT`/comments/multi-statements | Added write keywords, comment/semicolon checks, read-only role + AST parser note |
| SEC-04 | HIGH | `skills/ai-security/prompt-injection-defense/SKILL.md` | Static `</?user_data>` stripping vulnerable to nested-tag bypass | Switched to per-request random nonce tag `<user_data_{nonce}>` |
| SEC-05 | HIGH | `mcps/quality/sentry/mcp.json` & `docs/index.html` | Secret passed via `--auth-token` CLI flag (visible in process lists/history) | Removed flag from `args`; pass via `env.SENTRY_AUTH_TOKEN` |
| SEC-06 | MEDIUM | `mcps/planning/github/mcp.json` | Deprecated npm server ran unsandboxed on host | Migrated to official Docker image with `--read-only`, `--cap-drop=ALL`, `no-new-privileges` |
| SEC-07 | MEDIUM | `mcps/data/supabase/mcp.json` | Unscoped default Supabase access | Enabled `--read-only` flag by default |
| SEC-08 | MEDIUM | `mcps/data/{postgres,redis}/mcp.json` | Literal `user:password@localhost` placeholder in CLI `args` | Replaced with explicit placeholder tokens and read-only guidance |
| SEC-09 | MEDIUM | `.github/workflows/pages.yml` | Excessive `contents: write` permission | Tightened to `contents: read` |
| SEC-10 | MEDIUM | `skills/devops/git-vibe-checkpoint/SKILL.md` | Destructive rollback instructions without confirmation guardrail | Prohibited `git clean -fdx`; required explicit user approval for hard resets |
| SEC-11 | LOW | `docs/index.html` | Unescaped category label in filter chips (`innerHTML`) and `javascript:void(0)` link | Escaped with `escHtml(cat)` and replaced link with semantic `<button type="button">` |
| SEC-12 | LOW | `skills/safety/env-secret-safety/SKILL.md` | `.gitignore` example missed `.env.*` (e.g. `.env.production`) | Updated to `.env`, `.env.*`, `!.env.example` |
| SEC-13 | LOW | `skills/web/developer-console-signature/SKILL.md` | Template snippets embedded real author email/links | Replaced with generic placeholders + safety checklist rule |

## Automated Enforcement Added
- `tests/validate-mcps.js`: Blocks `--auth-token`, `--api-key`, `--password`, `--secret`, and `://user:pass@` inside `args`, and rejects `@latest` or unpinned package/image references across `npx`, `uvx`, and `docker`.
- `tests/validate-ecosystem.js`: Runs static secret regex scan across `skills/`, `mcps/`, `agents/`, `rules/`, `plugins/`, `scripts/`, and `docs/` (excluding intentional pattern-table docs).

## Residual Risks
- Static regex scanning cannot replace dedicated secret scanners (`gitleaks`, `trufflehog`) over full Git history.
- All 12 MCP configs now pin exact published versions (`pkg@x.y.z`, `pkg==x.y.z`, `:v2.4.1`); highest-security environments can additionally pin `sha256` OCI image digests for Docker images.
- Live runtime security behavior of external MCP servers was not tested here.
