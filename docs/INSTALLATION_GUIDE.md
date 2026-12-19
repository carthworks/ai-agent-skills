# Installation Guide

## Prerequisites

- **macOS / Linux (`scripts/install.sh`)**: `bash`, `curl`, `tar` (and `node` for `--with-deps` plugin dependency resolution).
- **Windows (`scripts/install.ps1`)**: PowerShell 5.1+ with internet access (no extra tools required).
- **Repository validation / development**: Node.js `>= 18` (CI runs Node `22`).
- **MCP runtimes (only for MCPs you enable)**:
  - Node-based MCPs: `node` / `npx` (Node 18+)
  - Python-based MCPs (`fetch`, `docker`, `sentry`): `uv` / `uvx`
  - Docker-based MCPs (`github`): Docker Engine / Desktop

## Quick Install

### Interactive Menu (Dynamically Discovers All Components)

- **macOS / Linux**:
  ```bash
  bash -c "$(curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh)"
  ```
- **Windows (PowerShell)**:
  ```powershell
  irm https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.ps1 | iex
  ```

### Direct Install, Dependencies, Preview & Uninstall

```bash
# List all available plugins, skills, agents, rules, and MCPs
bash scripts/install.sh --list

# Install a plugin AND all bundled skills, agents, rules (+ print MCP JSON snippet)
bash scripts/install.sh --with-deps plugins/fullstack-quality-pack

# Preview installation into a custom directory without modifying files
bash scripts/install.sh --dry-run --target-dir .cursor skills/web/nextjs-performance

# Uninstall an item cleanly (offline)
bash scripts/install.sh --uninstall skills/web/nextjs-performance

# Install all plugins, skills, agents, and rules
bash scripts/install.sh all
```

PowerShell equivalents:

```powershell
.\scripts\install.ps1 -List
.\scripts\install.ps1 -Target "plugins/fullstack-quality-pack" -WithDeps
.\scripts\install.ps1 -Target "skills/web/nextjs-performance" -TargetDir ".cursor" -DryRun
.\scripts\install.ps1 -Uninstall "skills/web/nextjs-performance"
.\scripts\install.ps1 -Target "all"
```

## Upgrading & Rollback

- **Upgrade**: Re-run the install command for the component; installers cleanly replace the target component directory/file.
- **Rollback**: Because installed files live inside `.agents/` (version-controlled if committed), roll back via `git checkout -- .agents/` or remove with `--uninstall`.

## Configuring MCP Environment Variables

Never hardcode tokens inside `mcp_config.json` committed to Git or pass secrets as CLI flags. Store local MCP secrets in your environment or an untracked user-level config file.

| MCP | Env Variable(s) |
|---|---|
| `stripe` | `STRIPE_SECRET_KEY` (use test mode) |
| `postgres` | `DATABASE_URL` (use read-only role) |
| `redis` | `REDIS_URL` (use read-only ACL) |
| `supabase` | `SUPABASE_ACCESS_TOKEN` |
| `cloudflare` | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` |
| `github` | `GITHUB_PERSONAL_ACCESS_TOKEN` |
| `linear` | `LINEAR_API_KEY` |
| `sentry` | `SENTRY_AUTH_TOKEN` |
