---
name: security-and-secret-hygiene
category: security
description: Strict security rules prohibiting hardcoded credentials, enforcing environment variable validation, and preventing sensitive data leaks.
priority: critical
scope:
  - all-projects
  - backend
  - frontend
  - ci-cd
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - security
    - secrets
    - env
    - safety
---

# Security & Secret Hygiene Rules

> **Precedence**: `critical` — overrides `token-efficiency`, `anti-bloat-and-modularity`, and convenience shortcuts in any conflict. Complements the `env-secret-safety` skill.

## Non-Negotiable Directives

1. **Zero Hardcoded Secrets**:
   - Never commit or print raw API keys, private certificates, DB connection strings, JWT secrets, or auth tokens in code, comments, logs, or docs.
   - Use `.env.example` with blank or clearly marked `<placeholder>` values for documentation.
2. **Environment Variable Validation**:
   - Enforce type-safe env parsing at server startup using schemas (e.g., Zod, Pydantic `BaseSettings`, or `t3-oss/env-nextjs`).
3. **Public vs. Private Variable Scoping**:
   - Never expose server secrets to client-side code (`NEXT_PUBLIC_`, `VITE_`, or `PUBLIC_` prefixes are strictly for public identifiers).
4. **Gitignore Verification**:
   - Verify `.gitignore` explicitly excludes `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`, `secrets/`, and `credentials.json`.
5. **CLI & MCP Secret Passing**:
   - Pass tokens via environment variables, never via CLI flags (e.g., avoid `--auth-token <secret>` or inline URL credentials in `args`).
