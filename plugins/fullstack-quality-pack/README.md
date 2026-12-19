# Fullstack Quality Pack

A quality, refactoring, and reliability bundle for TypeScript and fullstack engineering teams.

## Included Components
- **Skills**:
  - `skills/typescript/typescript-strict-mode` — Strict types, `unknown` narrowing, and exhaustive discriminated unions.
  - `skills/testing/test-coverage-guidance` — Unit/integration/E2E test pyramid strategy.
  - `skills/devops/code-review-checklist` — Structured BLOCKER/MAJOR/MINOR PR reviews.
  - `skills/web/fullstack-refactor-and-audit` — Modular backend refactoring, security/QA fixes, code-splitting, and audit report.
- **MCPs**:
  - `mcps/quality/sentry` — Error diagnostics and telemetry.
- **Subagents**:
  - `agents/code-reviewer` — Read-only pull request and architectural auditor.
- **Rules**:
  - `rules/typescript-strict-guardrails.md` (`high`) — Zero-`any` policy, Zod validation, `@ts-expect-error`.
  - `rules/clean-architecture-boundaries.md` (`high`) — Layer isolation guidelines.

## Recommended Workflow / Execution Order
1. Apply rules (`typescript-strict-guardrails`, `clean-architecture-boundaries`) continuously.
2. Use `fullstack-refactor-and-audit` for large refactors or `typescript-strict-mode` for targeted typing fixes.
3. Expand coverage with `test-coverage-guidance` and verify against real test runners.
4. Delegate final PR diff inspection to `code-reviewer` using `code-review-checklist`.
5. Optionally connect `sentry` MCP to inspect runtime error regressions.

## Required Environment Variables (MCPs)
- `SENTRY_AUTH_TOKEN` — Required only if enabling the `sentry` MCP server. Pass via `env`, never CLI args.

## Security Boundaries
- `code-reviewer` is strictly read-only (`view_file`, `grep_search`, `list_dir`).
- Never commit `.env` values or weaken strictness/security rules to bypass failing checks.

## Install
```bash
# Install bundle + all bundled skills, agents, rules, and print MCP snippet:
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/fullstack-quality-pack
```
