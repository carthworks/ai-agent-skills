# Production Launch Pack

An end-to-end launch verification suite designed to take web apps from local development to production deployment.

## Included Components
- **Skills**:
  - `skills/web/production-web-app-launch` — Production readiness gap audit (SEO, a11y, security, forms, AI, deployment).
  - `skills/web/web-trust-and-compliance` — Essential trust pages, privacy/consent, anti-dark-patterns, licensing, and WCAG 2.1 AA.
  - `skills/web/nextjs-performance` — Bundle optimization, Core Web Vitals, and Next.js 15+ caching.
- **MCPs**:
  - `mcps/devops/cloudflare` — DNS, edge Workers, KV/D1/R2 inspection.
  - `mcps/browser/chrome-devtools` — Browser DOM, console, network, and performance inspection.
- **Subagents**:
  - `agents/qa-engineer` — Test matrix, edge-case, and smoke verification specialist.
- **Rules**:
  - `rules/token-efficiency.md` (`medium`) — Surgical diffs and context-efficient execution.

## Recommended Workflow / Execution Order
1. Run `production-web-app-launch` Phase 0–1 to detect runnable tooling and route only relevant `references/`.
2. Audit legal/trust/consent/WCAG requirements with `web-trust-and-compliance` (do not invent business/legal facts).
3. Optimize Core Web Vitals and caching with `nextjs-performance` (when using Next.js).
4. Delegate verification and smoke tests to `qa-engineer` with `chrome-devtools` MCP if available.
5. Inspect deployment/edge configuration via `cloudflare` MCP (read-only first).

## Required Environment Variables (MCPs)
- `CLOUDFLARE_API_TOKEN` & `CLOUDFLARE_ACCOUNT_ID` — Required only if enabling `cloudflare` MCP (scope token minimally).
- `chrome-devtools` requires no secrets.

## Security Boundaries
- Do not fabricate legal/company/pricing facts or mark unexecuted checks `VERIFIED`.
- Require explicit human approval before DNS, infrastructure, or billing/legal changes.

## Install
```bash
# Install bundle + all bundled skills, agents, rules, and print MCP snippet:
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/production-launch-pack
```
