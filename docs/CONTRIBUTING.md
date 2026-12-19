# Contributing Guide

See also the root [CONTRIBUTING.md](../CONTRIBUTING.md) for quick-start instructions.

## Adding or Updating Components

1. **Skills**: Create `skills/<category>/<kebab-name>/SKILL.md` matching `skill.schema.json`. Include `metadata.tags` and a clear negative trigger (`Do NOT use for...`) in `description`. Move bulky material (>250–350 lines) into `references/*.md` linked with relative paths.
2. **MCPs**: Create `mcps/<category>/<kebab-name>/mcp.json` matching `mcp.schema.json`. Never put tokens, passwords, or `--auth-token` flags in `args`; use `env` placeholders and prefer read-only/sandboxed defaults.
3. **Subagents**: Create `agents/<kebab-name>/{agent.json,AGENT.md}` matching `agent.schema.json`. Keep `name`, `category`, `role`, `toolsAllowed`, and `metadata.version` identical across both files. Document skill/MCP dependencies, delegation boundaries, approval gates, and completion criteria.
4. **Rules**: Create `rules/<kebab-name>.md` matching `rule.schema.json` with `priority` (`critical` / `high` / `medium` / `low`) and `scope`.
5. **Plugins**: Create `plugins/<kebab-name>/{plugin.json,README.md}` matching `plugin.schema.json`. All `components.*` paths must exist on disk.

## Required Local Checks Before PR

```bash
npm run build   # Runs all 6 validation suites + regenerates docs/*.json & docs/index.html
```

Update `README.md`, `docs/COMPONENT_CATALOGUE.md`, and `CHANGELOG.md` whenever adding, renaming, or removing components.
