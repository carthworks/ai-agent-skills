# Architecture — Developer Agent Stack

## 1. Overview

`ai-agent-skills` (Developer Agent Stack) is a modular ecosystem of five coordinated component types designed for AI coding agents, backed by JSON Schema validation, automated catalogue generation, cross-platform installers, and a static GitHub Pages marketplace.

## 2. The Five-Pillar Architecture

```mermaid
flowchart TD
    subgraph Pillars["Developer Agent Stack"]
        R["Behavioral Rules (5)<br/>rules/*.md<br/>Precedence: critical > high > medium"]
        S["Skills (29)<br/>skills/<category>/<name>/SKILL.md<br/>+ references/, scripts/, templates/"]
        M["MCP Servers (12)<br/>mcps/<category>/<name>/mcp.json<br/>External runtime tools"]
        A["Specialist Subagents (3)<br/>agents/<name>/agent.json + AGENT.md<br/>Scoped roles & tool lists"]
        P["Composite Plugins (6)<br/>plugins/<name>/plugin.json<br/>Coordinated bundles"]
    end

    R -->|constrains| A
    R -->|constrains| S
    S -->|procedures for| A
    M -->|runtime tools for| A
    P -->|packages| S
    P -->|packages| M
    P -->|packages| A
    P -->|packages| R
```

| Pillar | Responsibility | Source Path | Schema |
|---|---|---|---|
| **Skills** | Step-by-step procedures, checklists, and progressive `references/` | `skills/<category>/<name>/SKILL.md` | `skill.schema.json` |
| **MCP Servers** | External tool integrations (`npx`, `uvx`, `docker`) | `mcps/<category>/<name>/mcp.json` | `mcp.schema.json` |
| **Subagents** | Role-based delegated specialists with explicit tool boundaries | `agents/<name>/{agent.json,AGENT.md}` | `agent.schema.json` |
| **Rules** | Cross-cutting behavioral constraints with explicit priority | `rules/<name>.md` | `rule.schema.json` |
| **Plugins** | Vertical workflow bundles combining the four layers above | `plugins/<name>/{plugin.json,README.md}` | `plugin.schema.json` |

## 3. Build, Validation & Distribution Pipeline

```mermaid
flowchart LR
    Src["skills/ mcps/ agents/<br/>rules/ plugins/"] --> Val["npm run validate<br/>(6 validation suites)"]
    Src --> Gen["scripts/generate-catalogue.js"]
    Gen --> JSON["docs/*.json<br/>(single source of truth)"]
    Gen --> HTML["docs/index.html<br/>(embedded + vm.Script checked)"]
    Val --> CI["GitHub Actions<br/>validate.yml + pages.yml"]
    HTML --> Pages["GitHub Pages Marketplace"]
    Src --> Inst["scripts/install.sh<br/>scripts/install.ps1"]
```

- **Progressive Disclosure**: Large skills (`ai-security-quality-checks`, `web-trust-and-compliance`, `vibe-coding-documentation`, `vibe-ui-delight`, `production-web-app-launch`, `fullstack-refactor-and-audit`) keep `SKILL.md` concise (~90–225 lines) and route detail into `references/*.md`.
- **Single Source of Truth**: `scripts/generate-catalogue.js` generates all `docs/*.json` files, embeds fallback arrays in `docs/index.html` (for `file://` compatibility), syncs header/tab counters, and verifies inline JavaScript syntax via `vm.Script`.
- **Zero-Runtime Repo**: The repository itself has zero production `dependencies`; `devDependencies` (`ajv`, `ajv-formats`, `gray-matter`, `glob`) exist solely for validation and catalogue generation.
