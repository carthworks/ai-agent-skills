# Security Guidelines

## 1. Secret Hygiene
- Never commit API keys, tokens, private keys, or real connection strings anywhere in this repository or in projects consuming it.
- Always pass MCP credentials via environment variables (`env`), never CLI flags (`--auth-token`, `--api-key`, `--password`) or inline `user:pass@host` URLs.
- `tests/validate-mcps.js` enforces secret-free CLI `args` **and exact version pinning** (`pkg@x.y.z` for `npx`, `pkg==x.y.z` for `uvx`, `:vX.Y.Z` tag or `@sha256:...` digest for `docker`) — `@latest` and unpinned references fail CI. `tests/validate-ecosystem.js` runs a static secret pattern scan across all core directories.

## 2. Least-Privilege MCP Configuration
- **GitHub MCP**: Runs via official sandboxed Docker container (`--read-only`, `--cap-drop=ALL`, `--security-opt no-new-privileges`).
- **Supabase MCP**: Defaults to `--read-only`.
- **PostgreSQL / Redis MCPs**: Descriptions mandate read-only database roles / ACLs and placeholders instead of embedded credentials.
- **Stripe MCP**: Intended for test-mode credentials only.

## 3. Subagent Tool Boundaries
- `code-reviewer` is strictly read-only (`view_file`, `grep_search`, `list_dir`).
- `qa-engineer` and `security-auditor` scope `run_command` to non-destructive test/audit commands and require explicit human approval for destructive, mutating, or history-rewriting operations.

## 4. Supply-Chain & CI/CD Security
- GitHub Actions workflows enforce least-privilege permissions (`contents: read` on `validate.yml` and `pages.yml`).
- Avoid unverified third-party packages; keep `dependencies` empty in `package.json`.
- For security-sensitive skills (`agent-tool-guardrails`, `prompt-injection-defense`, `rag-data-leakage-prevention`, `ai-security-quality-checks`), review code snippets before pasting into production (regex filters are defense-in-depth, never a sole security boundary).

## 5. Reporting Vulnerabilities
Do not open public issues with live credentials or active exploits. Contact the maintainer listed in `README.md` privately after rotating any exposed credential.
