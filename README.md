# ai-agent-skills (Developer Agent Stack)

> A curated collection of **Skills**, **Model Context Protocol (MCP)** servers, **Specialist Subagents**, **Behavioral Rules**, and **Composite Plugins** for [Antigravity IDE](https://antigravity.dev), Claude Desktop, Cursor, and modern AI coding agents.
> Drop skills into your workspace to teach your agent specialised workflows, plug in MCP servers for live runtime execution, assign subagents to domain tasks, and enforce strict behavioral guardrails.

![Skills](https://img.shields.io/badge/skills-29-blueviolet?style=flat-square)
![MCPs](https://img.shields.io/badge/MCPs-12-blue?style=flat-square)
![Subagents](https://img.shields.io/badge/subagents-3-purple?style=flat-square)
![Rules](https://img.shields.io/badge/rules-5-teal?style=flat-square)
![Plugins](https://img.shields.io/badge/plugins-6-orange?style=flat-square)
![License](https://img.shields.io/badge/license-Apache--2.0-green?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)
[![Marketplace](https://img.shields.io/badge/marketplace-live-blueviolet?style=flat-square)](https://carthworks.github.io/ai-agent-skills/)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Donate%20$2-FFDD00?style=flat-square&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/tkarthikeyw)

![ai-agent-skills banner](ai-skil-set.png)

---

## 🏛️ The 5 Pillars of the New Era Developer Stack

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│                           DEVELOPER AGENT STACK                                   │
├─────────────────────────┬─────────────────────────┬───────────────────────────────┤
│ 1. 🧠 Skills            │ 2. 🔌 MCP Servers       │ 3. 🤖 Specialist Subagents    │
│ Step-by-step reasoning  │ Live runtime tools &    │ Role-based autonomous agents  │
│ playbooks & checklists  │ database/browser APIs   │ with scoped permissions       │
├─────────────────────────┴─────────────────────────┴───────────────────────────────┤
│ 4. 📜 Behavioral Rules & Guardrails    5. 📦 Composite Plugins & Stacks           │
│ Strict constraints, token efficiency   Pre-bundled fullstack suites combining     │
│ and clean architecture boundaries      Skills + MCPs + Subagents + Rules          │
└───────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🧠 Skills Catalogue
> **What it is**: Modular markdown playbooks (`SKILL.md`) with progressive disclosure (`references/`) that teach your AI agent domain-specific reasoning, standards, and checklists while keeping initial context lightweight.  
> **How to use**: Drop into `.agents/skills/<name>/` in your project — your agent automatically discovers and applies them on relevant tasks.

| Skill | Category | Version | Description | 1-Click Install Command |
|-------|----------|---------|-------------|-------------------------|
| [production-web-app-launch](skills/web/production-web-app-launch/) | `web` | `v1.1` · 8 refs | Audit and fix production-readiness gaps — accessibility, SEO, security, forms, mobile, deployment config. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/production-web-app-launch` |
| [fullstack-refactor-and-audit](skills/web/fullstack-refactor-and-audit/) | `web` | `v1.1` · 4 refs | Restructure backend into `app/`, audit & fix security/QA bugs, harden frontend with code-splitting, tests & audit report. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/fullstack-refactor-and-audit` |
| [web-trust-and-compliance](skills/web/web-trust-and-compliance/) | `web` | `v1.1` · 3 refs | Audit legal compliance, privacy policies, terms & conditions, cancellation/refund, consent, licensing & accessibility. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/web-trust-and-compliance` |
| [handcrafted-web-design](skills/web/handcrafted-web-design/) | `web` | `v1` · 3 refs | Design and build distinctive, human-crafted, production-ready websites that avoid generic AI/template aesthetics. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/handcrafted-web-design` |
| [developer-console-signature](skills/web/developer-console-signature/) | `web` | `v1.1` | Inject styled developer signatures, 6-pillar branding, metadata & typed DevTools helpers (`window.<App>`). | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/developer-console-signature` |
| [nextjs-performance](skills/web/nextjs-performance/) | `web` | `v1.1` | Optimise Next.js for Core Web Vitals, bundle size, `next/image`, fonts & explicit Next.js 15+ App Router caching. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/nextjs-performance` |
| [api-design-rest](skills/web/api-design-rest/) | `web` | `v1.1` | Design clean, RFC-aligned REST APIs — URL naming, HTTP methods, status codes, pagination, `Idempotency-Key` & RFC 9457 errors. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/api-design-rest` |
| [vibe-ui-delight](skills/web/vibe-ui-delight/) | `web` | `v1.1` · 1 ref | 6-pillar UI polish with toasts, skeleton shimmers, empty states, tactile depth, mobile ergonomics & reduced-motion support. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/vibe-ui-delight` |
| [living-blueprint-tracker](skills/web/living-blueprint-tracker/) | `web` | `v1.1` | Maintain a lightweight, token-efficient `.app-spec.md` to prevent agent amnesia and context drift. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/web/living-blueprint-tracker` |
| [typescript-strict-mode](skills/typescript/typescript-strict-mode/) | `typescript` | `v1.1` | Enforce TypeScript strict mode, eliminate `any`, use `unknown` narrowing & exhaustive `never`-checked discriminated unions. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/typescript/typescript-strict-mode` |
| [test-coverage-guidance](skills/testing/test-coverage-guidance/) | `testing` | `v1.1` | Decide what to unit, integration, and E2E test. Covers testing pyramid, AAA pattern & CI setup. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/testing/test-coverage-guidance` |
| [git-commit-quality](skills/devops/git-commit-quality/) | `devops` | `v1.1` | Enforce Conventional Commits with Husky v9 setup. Blocks vague messages like "fix", "wip", "update". | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/git-commit-quality` |
| [git-vibe-checkpoint](skills/devops/git-vibe-checkpoint/) | `devops` | `v1.1` | Automated micro-checkpoints, safe named stashes, shell functions & confirmed rollbacks for vibe coding sessions. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/git-vibe-checkpoint` |
| [code-review-checklist](skills/devops/code-review-checklist/) | `devops` | `v1.1` | Structured PR review across correctness, security, performance, tests, and maintainability. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/code-review-checklist` |
| [dockerfile-best-practices](skills/devops/dockerfile-best-practices/) | `devops` | `v1.1` | Write secure, minimal Dockerfiles — `node:22-alpine` multi-stage builds, `COPY --chown`, non-root user & layer caching. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/dockerfile-best-practices` |
| [env-secret-safety](skills/safety/env-secret-safety/) | `safety` | `v1.1` | Prevent hardcoded secrets and API keys. Enforces `.env.*` hygiene, startup validation & credential detection. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/safety/env-secret-safety` |
| [ai-security-quality-checks](skills/ai-security/ai-security-quality-checks/) | `ai-security` | `v1.1` · 3 refs | Programmatic AI validation — deterministic checks, cached cross-encoder grounding, bounded retries & CI quality gates. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/ai-security-quality-checks` |
| [prompt-injection-defense](skills/ai-security/prompt-injection-defense/) | `ai-security` | `v1.1` | Defend against direct & indirect prompt injection — nonce-scoped delimiters, canary tokens & dual-LLM quarantine. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/prompt-injection-defense` |
| [llm-red-teaming](skills/ai-security/llm-red-teaming/) | `ai-security` | `v1.1` | Adversarial testing & red-teaming for LLMs — jailbreaks, crescendo multi-turn attacks & runnable `pytest` harnesses. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/llm-red-teaming` |
| [owasp-llm-top-10](skills/ai-security/owasp-llm-top-10/) | `ai-security` | `v1.1` | Full OWASP Top 10 for LLM Applications (LLM01–LLM10) audit playbook with linked deep-defense guides. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/owasp-llm-top-10` |
| [rag-data-leakage-prevention](skills/ai-security/rag-data-leakage-prevention/) | `ai-security` | `v1.1` | Prevent PII exposure & cross-tenant data leakage in RAG — ingestion scrubbing, vector ACLs (`query_points`) & DLP filtering. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/rag-data-leakage-prevention` |
| [agent-tool-guardrails](skills/ai-security/agent-tool-guardrails/) | `ai-security` | `v1.1` | Security boundaries for AI agent tools — risk tiers, human confirmation, tuple allowlists, `is_relative_to` & SQL guards. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/ai-security/agent-tool-guardrails` |
| [vibe-coding-documentation](skills/vibe-code/vibe-coding-documentation/) | `vibe-code` | `v1` · 2 refs | Enforce clear documentation, intent comments, test matrices, traceability, and handoff reports in AI-assisted development. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/vibe-code/vibe-coding-documentation` |
| [auth-and-session-security](skills/safety/auth-and-session-security/) | `safety` | `v1` | Secure OAuth2/OIDC PKCE, sessions, JWT handling, cookie flags, CSRF, RBAC/IDOR, Argon2id hashing & rate limiting. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/safety/auth-and-session-security` |
| [database-migrations-safety](skills/data/database-migrations-safety/) | `data` | `v1` | Zero-downtime expand-and-contract SQL migrations, `CONCURRENTLY` indexes, `NOT VALID` constraints, lock timeouts & rollbacks. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/data/database-migrations-safety` |
| [github-actions-security](skills/devops/github-actions-security/) | `devops` | `v1` | Harden GitHub Actions — SHA pinning, least-privilege `permissions:`, OIDC federation, injection & cache poisoning guards. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/github-actions-security` |
| [observability-and-logging](skills/devops/observability-and-logging/) | `devops` | `v1` | Structured JSON logging, trace/correlation IDs, OpenTelemetry, RED/USE metrics, PII redaction, probes & SLO alerts. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/observability-and-logging` |
| [kubernetes-hardening](skills/devops/kubernetes-hardening/) | `devops` | `v1` | Hardened Kubernetes manifests — restricted PSS, non-root, read-only rootfs, resource limits, NetworkPolicies & RBAC. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/devops/kubernetes-hardening` |
| [python-modern-tooling](skills/python/python-modern-tooling/) | `python` | `v1` | Modern Python standards — `uv`, `pyproject.toml`, `ruff`, strict `mypy`/`pyright`, Pydantic v2, safe async I/O & `pytest`. | `curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh \| bash -s -- skills/python/python-modern-tooling` |

---

## 🔌 Model Context Protocol (MCP) Catalogue
> **What it is**: Open-standard protocol servers giving your AI agent live runtime access to databases, web browsers, terminal commands, and APIs.  
> **How to use**: Add the JSON configuration to your agent's `mcp_config.json` or run on-demand via `npx` / `uvx` with zero setup.

| Server | Category | Command / Runtime | Description |
|---|---|---|---|
| [github](mcps/planning/github/mcp.json) | `planning` | `docker run ... ghcr.io/github/github-mcp-server:v2.4.1` | Search code, manage pull requests, create/update issues and inspect commits (sandboxed Docker). |
| [linear](mcps/planning/linear/mcp.json) | `planning` | `npx linear-mcp-server@0.1.0` | Query, create, and update Linear issues, search project roadmaps and sprints. |
| [chrome-devtools](mcps/browser/chrome-devtools/mcp.json) | `browser` | `npx chrome-devtools-mcp@1.17.0` | Inspect live DOM, capture network logs, take screenshots, troubleshoot UI console errors. |
| [playwright](mcps/browser/playwright/mcp.json) | `browser` | `npx @playwright/mcp@0.0.88` | Official Microsoft Playwright headless browser automation, E2E clicks, form fills, multi-page flows. |
| [postgres](mcps/data/postgres/mcp.json) | `data` | `npx @modelcontextprotocol/server-postgres@0.6.2` | Least-privilege read-only PostgreSQL schema & query inspection (no hardcoded credentials). |
| [supabase](mcps/data/supabase/mcp.json) | `data` | `npx @supabase/mcp-server-supabase@0.22.0 --read-only` | Official Supabase MCP server in read-only mode by default (tables, schemas, Edge Functions, migrations). |
| [redis](mcps/data/redis/mcp.json) | `data` | `npx @modelcontextprotocol/server-redis@2025.4.25` | Inspect Redis cache keys, TTLs, data types (hashes/sets/streams), and pub/sub (use read-only ACL). |
| [fetch](mcps/api/fetch/mcp.json) | `api` | `uvx mcp-server-fetch==2026.12.18` | Fetch web content, test REST and GraphQL endpoints, download API schemas. |
| [stripe](mcps/api/stripe/mcp.json) | `api` | `npx @stripe/mcp@0.3.4` | Inspect Stripe test-mode charges, customers, subscriptions, and verify webhooks. |
| [docker](mcps/devops/docker/mcp.json) | `devops` | `uvx mcp-server-docker==0.3.0` | Inspect containers, images, volumes, and tail live logs in docker-compose. |
| [cloudflare](mcps/devops/cloudflare/mcp.json) | `devops` | `npx @cloudflare/mcp-server-cloudflare@0.2.0` | Inspect DNS records, Workers, KV namespaces, D1 databases, and R2 storage buckets. |
| [sentry](mcps/quality/sentry/mcp.json) | `quality` | `uvx mcp-server-sentry==2025.1.14` | Retrieve live stack traces, crash reports, and issue telemetry (`SENTRY_AUTH_TOKEN` via env). |

---

## 🤖 Specialist Subagents Catalogue
> **What it is**: Autonomous, role-based subagent personas configured with tailored system prompts, restricted toolsets, and scoped objectives.  
> **How to use**: Place in `.agents/agents/<name>/` and delegate complex tasks to specialist subagents (e.g. SecurityAuditor, CodeReviewer).

| Subagent | Category | Role | Description |
|---|---|---|---|
| [security-auditor](agents/security-auditor/) | `security` | Senior Security & Vulnerability Auditor | Scans for OWASP Top 10 vulnerabilities, hardcoded secrets, injection flaws, and unsafe dependencies. |
| [code-reviewer](agents/code-reviewer/) | `review` | Principal Code Reviewer & Architecture Guardian | Enforces correctness, strict typing, error handling, performance regressions, and architectural boundaries. |
| [qa-engineer](agents/qa-engineer/) | `quality` | Staff QA & Test Automation Specialist | Designs test pyramid plans, edge-case generation, synthetic regression testing, and E2E test suites. |

---

## 📜 Behavioral Rules & Guardrails Catalogue
> **What it is**: High-leverage behavioral constraints and style contracts enforcing token efficiency, strict typing, security hygiene, and clean architecture.  
> **How to use**: Place in `.agents/rules/` or reference inside your `.instructions`, `AGENTS.md`, or `.cursorrules` to guide every agent response.

| Rule Preset | Category | Description |
|---|---|---|
| [token-efficiency](rules/token-efficiency.md) | `efficiency` | Minimizes token consumption, enforces surgical diffs, avoids redundant reads, and streamlines responses. |
| [typescript-strict-guardrails](rules/typescript-strict-guardrails.md) | `quality` | Enforces zero `any` policy, discriminated unions, runtime Zod boundary validation, and exhaustive typing. |
| [clean-architecture-boundaries](rules/clean-architecture-boundaries.md) | `architecture` | Enforces strict separation of UI presentation, domain business logic, and infrastructure/data access layers. |
| [anti-bloat-and-modularity](rules/anti-bloat-and-modularity.md) | `architecture` | Prevents file bloat (>250 lines) during vibe coding by enforcing component splitting & custom hooks. |
| [security-and-secret-hygiene](rules/security-and-secret-hygiene.md) | `security` | Prohibits hardcoded credentials, enforces `.env` validation, and prevents client-side secret exposure. |

---

## 📦 Composite Plugins & Bundles Catalogue
> **What it is**: Curated multi-component packages bundling complementary Skills, MCPs, Subagents, and Rules into unified vertical domain packs.  
> **How to use**: Copy the bundle into `.agents/plugins/<name>/` to equip your AI agent with an entire development toolkit in a single step.

| Plugin Bundle | Category | Key Components | Description |
|---|---|---|---|
| [web-security-pack](plugins/web-security-pack/) | `security` | Skills: `web-trust-and-compliance`, `env-secret-safety`<br>MCP: `sentry`<br>Agent: `security-auditor`<br>Rule: `security-and-secret-hygiene.md` | Defense-in-depth web application security suite. |
| [production-launch-pack](plugins/production-launch-pack/) | `launch` | Skills: `production-web-app-launch`, `web-trust-and-compliance`, `nextjs-performance`<br>MCPs: `cloudflare`, `chrome-devtools`<br>Agent: `qa-engineer`<br>Rule: `token-efficiency.md` | Comprehensive pre-launch and edge deployment verification stack. |
| [fullstack-quality-pack](plugins/fullstack-quality-pack/) | `quality` | Skills: `typescript-strict-mode`, `test-coverage-guidance`, `code-review-checklist`, `fullstack-refactor-and-audit`<br>MCP: `sentry`<br>Agent: `code-reviewer`<br>Rules: `typescript-strict-guardrails.md`, `clean-architecture-boundaries.md` | Fullstack code quality, testing pyramid, and PR review bundle. |
| [ai-security-pack](plugins/ai-security-pack/) | `security` | Skills: all 6 `ai-security` skills (`owasp-llm-top-10`, `prompt-injection-defense`, `agent-tool-guardrails`, `rag-data-leakage-prevention`, `llm-red-teaming`, `ai-security-quality-checks`)<br>MCP: `sentry`<br>Agent: `security-auditor`<br>Rule: `security-and-secret-hygiene.md` | End-to-end LLM and agentic security, red-teaming, and eval suite. |
| [vibe-coding-pack](plugins/vibe-coding-pack/) | `fullstack` | Skills: `living-blueprint-tracker`, `vibe-coding-documentation`, `git-vibe-checkpoint`, `vibe-ui-delight`, `env-secret-safety`<br>MCP: `chrome-devtools`<br>Agent: `qa-engineer`<br>Rules: `anti-bloat-and-modularity.md`, `token-efficiency.md` | Fast, disciplined AI prototyping with drift protection and UI polish. |
| [backend-api-pack](plugins/backend-api-pack/) | `devops` | Skills: `api-design-rest`, `database-migrations-safety`, `dockerfile-best-practices`, `observability-and-logging`, `auth-and-session-security`, `test-coverage-guidance`<br>MCPs: `postgres`, `redis`, `fetch`<br>Agent: `code-reviewer`<br>Rules: `clean-architecture-boundaries.md`, `security-and-secret-hygiene.md` | Production backend, API security, migrations, containers & observability stack. |

---

## 🚀 Quick Install & Project Layout

### Installation Options

#### Option A — Direct Copy
```bash
# Skills
cp -r skills/web/production-web-app-launch .agents/skills/

# Subagents
cp -r agents/security-auditor .agents/agents/

# Rules
cp rules/token-efficiency.md .agents/rules/

# Plugins
cp -r plugins/web-security-pack .agents/plugins/
```

#### Option B — One-liner Remote Installers (Auto-creates `.agents/` hierarchy)

**Interactive Menu (Pick & Choose):**
- **macOS / Linux**: `bash -c "$(curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh)"`
- **Windows (PowerShell)**: `irm https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.ps1 | iex`

**Direct Single-Item Installs (Runs anywhere, creates `.agents/*` if missing):**
```bash
# Install a Plugin bundle + all bundled skills, agents, rules, and print MCP config:
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/web-security-pack

# List all components / preview / uninstall / custom directory:
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --list
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --dry-run --target-dir .cursor skills/web/nextjs-performance
bash scripts/install.sh --uninstall skills/web/nextjs-performance

# Install a Skill directly into .agents/skills/
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- skills/web/web-trust-and-compliance

# Install a Subagent directly into .agents/agents/
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- agents/security-auditor

# Install a Rule preset directly into .agents/rules/
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- rules/security-and-secret-hygiene.md

# Install everything (Full 5-Pillar Developer Stack)
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- all
```

### Workspace Layout (`.agents/`)
```
your-project/
└── .agents/
    ├── skills/       ← Drop SKILL.md folders here
    ├── agents/       ← Drop specialist subagent folders here
    ├── rules/        ← Drop behavioral rule presets here
    ├── plugins/      ← Drop composite plugin bundles here
    └── mcp_config.json ← Configure MCP servers here
```

---

## 📚 Documentation, Governance & Audit Reports

- **Architecture & Design**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/DEPENDENCY_MAP.md](docs/DEPENDENCY_MAP.md) · [docs/COMPONENT_CATALOGUE.md](docs/COMPONENT_CATALOGUE.md)
- **Setup & Compatibility**: [docs/INSTALLATION_GUIDE.md](docs/INSTALLATION_GUIDE.md) · [docs/COMPATIBILITY_MATRIX.md](docs/COMPATIBILITY_MATRIX.md)
- **Standards & Security**: [docs/SECURITY_GUIDELINES.md](docs/SECURITY_GUIDELINES.md) · [docs/TESTING_STRATEGY.md](docs/TESTING_STRATEGY.md) · [docs/DEVELOPMENT_STANDARDS.md](docs/DEVELOPMENT_STANDARDS.md) · [docs/RELEASE_PROCESS.md](docs/RELEASE_PROCESS.md) · [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)
- **Audit Reports**: [reports/STACK_AUDIT_REPORT.md](reports/STACK_AUDIT_REPORT.md) · [reports/QUALITY_SCORECARD.md](reports/QUALITY_SCORECARD.md) · [reports/SECURITY_AUDIT.md](reports/SECURITY_AUDIT.md) · [reports/PERFORMANCE_REPORT.md](reports/PERFORMANCE_REPORT.md) · [reports/VALIDATION_REPORT.md](reports/VALIDATION_REPORT.md)
- **History**: [CHANGELOG.md](CHANGELOG.md)

---

## Contributing & Validation

Run local validation across the entire stack:
```bash
npm test          # Validates schemas, folder/name matching, duplicates, relative links, stray files & advisories
npm run generate  # Re-generates catalogue JSON files & synchronizes docs/index.html (data + counts)
npm run build     # Runs validate followed by generate
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## License

Apache-2.0 — see [LICENSE](LICENSE).

---

## ☕ Support the Project

If these skills, MCPs, and agent playbooks saved you time or improved your workflow, consider supporting future development with a coffee:

<a href="https://buymeacoffee.com/tkarthikeyw" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="46">
</a>

---

## Author

**Karthikeyan T** · [@carthworks](https://github.com/carthworks)
- ✉️ [tkarthikeyan@gmail.com](mailto:tkarthikeyan@gmail.com)
- 💼 [Connect on LinkedIn](https://www.linkedin.com/in/carthworks)
- 🐙 [github.com/carthworks](https://github.com/carthworks)

> *Supercharging the next generation of software engineering.*
