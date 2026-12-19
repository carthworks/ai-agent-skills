# Backend & API Pack

Production backend engineering bundle covering REST contracts, auth & session security, zero-downtime SQL migrations, structured observability, hardened Docker images, and clean layered architecture.

## Included Components
- **Skills (6)**: `api-design-rest`, `database-migrations-safety`, `dockerfile-best-practices`, `observability-and-logging`, `auth-and-session-security`, `test-coverage-guidance`
- **MCPs (3)**: `mcps/data/postgres`, `mcps/data/redis`, `mcps/api/fetch`
- **Subagents (1)**: `agents/code-reviewer`
- **Rules (2)**: `rules/clean-architecture-boundaries.md` (`high`), `rules/security-and-secret-hygiene.md` (`critical`)

## Recommended Workflow / Execution Order
1. Design resource contracts (`api-design-rest`) and layered boundaries (`clean-architecture-boundaries`).
2. Implement authentication, sessions, RBAC, and rate limiting (`auth-and-session-security`).
3. Author reversible, lock-safe migrations (`database-migrations-safety`).
4. Add structured JSON logs, redaction, probes, and traces (`observability-and-logging`).
5. Package with multi-stage non-root containers (`dockerfile-best-practices`) and test (`test-coverage-guidance`).
6. Delegate final PR diff audit to `code-reviewer`.

## Required Environment Variables (MCPs)
- `DATABASE_URL` — Read-only PostgreSQL connection string for `postgres` MCP.
- `REDIS_URL` — Least-privilege Redis ACL URL for `redis` MCP.
- `fetch` requires no secrets.

## Security Boundaries
- Always use read-only DB/Redis credentials for MCP inspection.
- Require explicit human approval before destructive production migrations or schema drops.

## Install
```bash
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/backend-api-pack
```
