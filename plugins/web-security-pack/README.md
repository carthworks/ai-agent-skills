# Web Security & Trust Pack

A defense-in-depth security and compliance bundle for web applications and SaaS platforms.

## Included Components
- **Skills**:
  - `skills/web/web-trust-and-compliance` — Legal, privacy, consent, licensing, accessibility, and anti-dark-pattern audit.
  - `skills/safety/env-secret-safety` — Secret detection, `.env.*` hygiene, and startup validation.
- **MCPs**:
  - `mcps/quality/sentry` — Error monitoring and leak/telemetry inspection.
- **Subagents**:
  - `agents/security-auditor` — OWASP, secret-hygiene, and vulnerability auditing specialist.
- **Rules**:
  - `rules/security-and-secret-hygiene.md` (`critical`) — Zero-leakage credential policies and env-only secret passing.

## Recommended Workflow / Execution Order
1. Activate `security-and-secret-hygiene` (`critical` precedence) before inspecting code.
2. Run `env-secret-safety` checks across source, configs, `.gitignore`, and `.env.example`.
3. Delegate codebase/API/dependency vulnerability triage to `security-auditor`.
4. Audit public trust pages, tracking SDKs, consent controls, and accessibility with `web-trust-and-compliance`.
5. Optionally connect `sentry` MCP to inspect runtime error payloads for unintended PII/secret exposure.

## Required Environment Variables (MCPs)
- `SENTRY_AUTH_TOKEN` — Required only if enabling `sentry` MCP. Pass via `env`, never CLI args.

## Security Boundaries
- Never print raw secret values in reports, commits, or logs.
- Require explicit human approval before rotating credentials, rewriting git history, or altering auth policies.

## Install
```bash
# Install bundle + all bundled skills, agents, rules, and print MCP snippet:
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/web-security-pack
```
