# Compatibility Matrix

Honest status distinguishing **verified in this environment**, **schema/format compatible (untested live)**, and **requires manual adapter**.

## 1. Operating Systems & Tooling

| Environment | Status | Evidence / Notes |
|---|---|---|
| Windows + PowerShell 5.1 | **VERIFIED (syntax & validators)** | `npm run build` and PowerShell AST parse of `scripts/install.ps1` passed locally |
| Node.js `>= 18` (tested on `v22.16.0`) | **VERIFIED** | Full validation suite & catalogue generator run cleanly |
| macOS / Linux (`bash`) | **SYNTAX VERIFIED, LIVE INSTALL UNVERIFIED** | `bash -n scripts/install.sh` passed locally and is enforced in `.github/workflows/validate.yml` |
| Python / `uvx` MCPs | **NOT LOCALLY VERIFIED** | `fetch`, `docker`, `sentry` configs validated against `mcp.schema.json` only |
| Docker MCP (`github`) | **NOT LOCALLY VERIFIED** | `ghcr.io/github/github-mcp-server` config validated against schema only |

## 2. AI Agent Platforms

| Platform | Expected Layout | Compatibility Status | Adapter Notes |
|---|---|---|---|
| **Antigravity IDE** | `.agents/{skills,rules,plugins,agents}/`, `.agents/mcp_config.json` | **Primary Target** (workspace discovery format matches repo) | Drop directly into `.agents/` |
| **Cursor** | `.cursor/rules/`, MCP via Settings / `.cursor/mcp.json` | **Partial (manual MCP config)** | Use `--target-dir .cursor` for rules; paste MCP JSON snippet into `.cursor/mcp.json` |
| **Claude Code** | `CLAUDE.md` / `.claude/` | **Partial (unverified live)** | Reference `rules/*.md` and `SKILL.md` paths or copy into `.claude/` |
| **Claude Desktop** | `claude_desktop_config.json` (`mcpServers` JSON) | **MCP JSON Compatible (unverified live)** | Copy JSON snippet from `docs/index.html` MCP Guide or card `Config` button |
| **VS Code-based Agents** | `.github/copilot-instructions.md` / workspace MCP config | **Manual Reference (unverified live)** | Inline relevant rule/skill text; configure MCP via editor settings |

> Note: No claim of live end-to-end activation is made for external platforms or remote MCP servers that were not executed in this environment.
