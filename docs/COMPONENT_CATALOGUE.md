# Component Catalogue

Verified inventory synchronized with repository contents (`29` skills, `12` MCPs, `3` subagents, `5` rules, `6` plugins). Machine-readable equivalents live in `docs/skills.json`, `docs/mcps.json`, `docs/agents.json`, `docs/rules.json`, and `docs/plugins.json`.

## 1. Skills (29)

| Skill | Category | Version | Refs | Activation Summary |
|---|---|---|---:|---|
| `agent-tool-guardrails` | `ai-security` | `v1.1` | 0 | Exposing APIs, shell commands, or DBs to AI agents (risk tiers, allowlists, path/SQL guards) |
| `ai-security-quality-checks` | `ai-security` | `v1.1` | 3 | Evaluating LLM outputs, grounding checks, cached cross-encoder, bounded retries, CI gates |
| `llm-red-teaming` | `ai-security` | `v1.1` | 0 | Adversarial LLM testing, jailbreaks, crescendo attacks, runnable `pytest` harness |
| `owasp-llm-top-10` | `ai-security` | `v1.1` | 0 | OWASP LLM01–LLM10 security audits and threat modeling |
| `prompt-injection-defense` | `ai-security` | `v1.1` | 0 | Prompt pipelines, untrusted input, nonce-scoped delimiters, canary tokens, quarantine LLM |
| `rag-data-leakage-prevention` | `ai-security` | `v1.1` | 0 | Securing RAG pipelines, PII scrubbing, vector ACLs (`query_points`/RLS), output DLP |
| `code-review-checklist` | `devops` | `v1.1` | 0 | PR/diff reviews across correctness, security, performance, tests, maintainability |
| `dockerfile-best-practices` | `devops` | `v1.1` | 0 | Writing/reviewing Dockerfiles (`node:22-alpine`, `COPY --chown`, non-root, `.dockerignore`) |
| `git-commit-quality` | `devops` | `v1.1` | 0 | Conventional Commits & Husky v9 enforcement |
| `git-vibe-checkpoint` | `devops` | `v1.1` | 0 | Micro-checkpoints, named stashes, confirmed rollbacks during rapid iteration |
| `env-secret-safety` | `safety` | `v1.1` | 0 | Preventing hardcoded credentials, `.env.*` hygiene, startup validation |
| `test-coverage-guidance` | `testing` | `v1.1` | 0 | Test pyramid strategy, AAA pattern, CI integration |
| `typescript-strict-mode` | `typescript` | `v1.1` | 0 | Strict `tsconfig.json`, `unknown` narrowing, `never`-checked discriminated unions |
| `vibe-coding-documentation` | `vibe-code` | `v1` | 2 | Full documentation, metadata, test matrices, changelog, and handoff reports |
| `api-design-rest` | `web` | `v1.1` | 0 | REST URLs, HTTP semantics, RFC 9110/9457 errors, pagination, `Idempotency-Key` |
| `developer-console-signature` | `web` | `v1.1` | 0 | Browser console branding & typed `window.<App>` DevTools helpers |
| `fullstack-refactor-and-audit` | `web` | `v1.1` | 4 | Modular backend restructuring, security/QA fixes, code-splitting, audit report |
| `living-blueprint-tracker` | `web` | `v1.1` | 0 | Lightweight `.app-spec.md` context anchor to prevent drift |
| `nextjs-performance` | `web` | `v1.1` | 0 | Next.js Core Web Vitals, `next/image`, fonts, bundle size, Next.js 15+ caching |
| `production-web-app-launch` | `web` | `v1.1` | 8 | Pre-launch readiness audit across a11y, SEO, security, forms, AI, deployment |
| `vibe-ui-delight` | `web` | `v1.1` | 1 | 6-pillar UI polish, toasts, skeletons, depth, mobile ergonomics, reduced motion |
| `web-trust-and-compliance` | `web` | `v1.1` | 3 | Legal pages, privacy/consent, anti-dark-patterns, IP licensing, WCAG 2.1 AA |
| `handcrafted-web-design` | `web` | `v1` | 3 | Distinctive, art-directed, human-crafted websites avoiding generic AI/template layouts |
| `auth-and-session-security` | `safety` | `v1` | 0 | OAuth2/OIDC PKCE, sessions, JWT, cookies, CSRF, RBAC/IDOR, Argon2id, rate limits |
| `database-migrations-safety` | `data` | `v1` | 0 | Zero-downtime expand/contract migrations, `CONCURRENTLY` indexes, `NOT VALID` constraints |
| `github-actions-security` | `devops` | `v1` | 0 | SHA-pinned actions, least-privilege `permissions:`, OIDC, script/cache injection defense |
| `observability-and-logging` | `devops` | `v1` | 0 | Structured JSON logs, trace IDs, OpenTelemetry, RED/USE, PII redaction, probes, SLOs |
| `kubernetes-hardening` | `devops` | `v1` | 0 | Restricted PSS, non-root, read-only rootfs, limits, probes, NetworkPolicies, RBAC |
| `python-modern-tooling` | `python` | `v1` | 0 | `uv`, `pyproject.toml`, `ruff`, strict `mypy`/`pyright`, Pydantic v2, async pitfalls |

## 2. MCP Servers (12)

| MCP | Category | Runtime | Command / Target | Required Env Vars | Version |
|---|---|---|---|---|---|
| `fetch` | `api` | `python` | `uvx mcp-server-fetch==2026.12.18` | None | `v1.1` |
| `stripe` | `api` | `node` | `npx -y @stripe/mcp@0.3.4` | `STRIPE_SECRET_KEY` | `v1.1` |
| `chrome-devtools` | `browser` | `node` | `npx -y chrome-devtools-mcp@1.17.0` | None | `v1.2` |
| `playwright` | `browser` | `node` | `npx -y @playwright/mcp@0.0.88` | None | `v1.2` |
| `postgres` | `data` | `node` | `npx -y @modelcontextprotocol/server-postgres@0.6.2` | `DATABASE_URL` | `v1.2` |
| `redis` | `data` | `node` | `npx -y @modelcontextprotocol/server-redis@2025.4.25` | `REDIS_URL` | `v1.2` |
| `supabase` | `data` | `node` | `npx -y @supabase/mcp-server-supabase@0.22.0 --read-only` | `SUPABASE_ACCESS_TOKEN` | `v1.2` |
| `cloudflare` | `devops` | `node` | `npx -y @cloudflare/mcp-server-cloudflare@0.2.0` | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | `v1.1` |
| `docker` | `devops` | `python` | `uvx mcp-server-docker==0.3.0` | None | `v1.2` |
| `github` | `planning` | `docker` | `docker run ... ghcr.io/github/github-mcp-server:v2.4.1` | `GITHUB_PERSONAL_ACCESS_TOKEN` | `v1.2` |
| `linear` | `planning` | `node` | `npx -y linear-mcp-server@0.1.0` | `LINEAR_API_KEY` | `v1.1` |
| `sentry` | `quality` | `python` | `uvx mcp-server-sentry==2025.1.14` | `SENTRY_AUTH_TOKEN` | `v1.2` |

## 3. Specialist Subagents (3)

| Subagent | Category | Tools Allowed | Version | Primary Role |
|---|---|---|---|---|
| `code-reviewer` | `review` | `view_file`, `grep_search`, `list_dir` | `v1.1` | Read-only PR, typing, performance & architecture reviewer |
| `qa-engineer` | `quality` | `view_file`, `grep_search`, `list_dir`, `run_command` | `v1.1` | Test pyramid, edge cases, regression & E2E automation |
| `security-auditor` | `security` | `view_file`, `grep_search`, `list_dir`, `run_command` | `v1.1` | Secret scanning, OWASP/AI security audit & threat modeling |

## 4. Behavioral Rules (5)

| Rule | Category | Priority | Scope | Version |
|---|---|---|---|---|
| `security-and-secret-hygiene` | `security` | `critical` | `all-projects`, `backend`, `frontend`, `ci-cd` | `v1.1` |
| `typescript-strict-guardrails` | `quality` | `high` | `typescript`, `nextjs`, `react`, `node-ts` | `v1.1` |
| `clean-architecture-boundaries` | `architecture` | `high` | `fullstack`, `backend`, `frontend` | `v1.1` |
| `anti-bloat-and-modularity` | `architecture` | `medium` | `frontend`, `react`, `vibe-coding` | `v1.1` |
| `token-efficiency` | `efficiency` | `medium` | `all-agents`, `all-projects` | `v1.1` |

## 5. Composite Plugins (6)

| Plugin | Category | Components | Version |
|---|---|---|---|
| `fullstack-quality-pack` | `quality` | 4 skills, 1 MCP, 1 agent, 2 rules | `v1.1` |
| `production-launch-pack` | `launch` | 3 skills, 2 MCPs, 1 agent, 1 rule | `v1.1` |
| `web-security-pack` | `security` | 2 skills, 1 MCP, 1 agent, 1 rule | `v1.1` |
| `ai-security-pack` | `security` | 6 skills, 1 MCP, 1 agent, 1 rule | `v1` |
| `vibe-coding-pack` | `fullstack` | 5 skills, 1 MCP, 1 agent, 2 rules | `v1` |
| `backend-api-pack` | `devops` | 6 skills, 3 MCPs, 1 agent, 2 rules | `v1` |
