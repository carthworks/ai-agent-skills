# Vibe Coding Pack

A disciplined rapid-prototyping bundle that prevents agent drift, bloated god components, broken edits, and unpolished UIs while keeping token usage lean.

## Included Components
- **Skills (5)**: `living-blueprint-tracker`, `vibe-coding-documentation`, `git-vibe-checkpoint`, `vibe-ui-delight`, `env-secret-safety`
- **MCPs (1)**: `mcps/browser/chrome-devtools`
- **Subagents (1)**: `agents/qa-engineer`
- **Rules (2)**: `rules/anti-bloat-and-modularity.md` (`medium`), `rules/token-efficiency.md` (`medium`)

## Recommended Workflow / Execution Order
1. Anchor the project with `living-blueprint-tracker` (`.app-spec.md`) before scaffolding.
2. Snapshot progress before multi-file edits using `git-vibe-checkpoint`.
3. Build modular UI (<250 lines/component) with `vibe-ui-delight` polish and `env-secret-safety` checks.
4. Verify flows in `chrome-devtools` MCP / `qa-engineer`.
5. Record docs, tests, and handoff notes with `vibe-coding-documentation`.

## Required Environment Variables (MCPs)
- None (`chrome-devtools` requires no secrets).

## Security Boundaries
- Never run `git clean -fdx` or hard resets without explicit user confirmation.
- Keep secrets in `.env.local` (never committed).

## Install
```bash
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/vibe-coding-pack
```
