# Cross-Component Dependency Map

## 1. Plugin Composition Graph

```mermaid
flowchart LR
    subgraph Plugins
        P1["fullstack-quality-pack"]
        P2["production-launch-pack"]
        P3["web-security-pack"]
    end

    subgraph Agents
        A1["code-reviewer"]
        A2["qa-engineer"]
        A3["security-auditor"]
    end

    subgraph MCPs
        M1["sentry"]
        M2["cloudflare"]
        M3["chrome-devtools"]
    end

    subgraph Rules
        R1["typescript-strict-guardrails"]
        R2["clean-architecture-boundaries"]
        R3["token-efficiency"]
        R4["security-and-secret-hygiene"]
    end

    P1 --> S_ts["typescript-strict-mode"]
    P1 --> S_tc["test-coverage-guidance"]
    P1 --> S_cr["code-review-checklist"]
    P1 --> S_fr["fullstack-refactor-and-audit"]
    P1 --> M1
    P1 --> A1
    P1 --> R1
    P1 --> R2

    P2 --> S_pl["production-web-app-launch"]
    P2 --> S_wt["web-trust-and-compliance"]
    P2 --> S_np["nextjs-performance"]
    P2 --> M2
    P2 --> M3
    P2 --> A2
    P2 --> R3

    P3 --> S_wt
    P3 --> S_es["env-secret-safety"]
    P3 --> M1
    P3 --> A3
    P3 --> R4
```

## 2. Subagent → Skill & MCP Dependencies

| Subagent | Primary Skills | Rules Enforced | Optional MCPs |
|---|---|---|---|
| `code-reviewer` | `code-review-checklist`, `typescript-strict-mode`, `api-design-rest` | `typescript-strict-guardrails`, `clean-architecture-boundaries`, `anti-bloat-and-modularity` | `github`, `sentry` |
| `qa-engineer` | `test-coverage-guidance`, `ai-security-quality-checks`, `production-web-app-launch` | `token-efficiency`, `clean-architecture-boundaries` | `playwright`, `chrome-devtools`, `sentry` |
| `security-auditor` | `env-secret-safety`, `owasp-llm-top-10`, `prompt-injection-defense`, `agent-tool-guardrails`, `rag-data-leakage-prevention`, `web-trust-and-compliance` | `security-and-secret-hygiene`, `typescript-strict-guardrails` | `sentry`, `github` |

## 3. Rule Precedence & Overlap Resolution

1. **`critical`**: `security-and-secret-hygiene` (always wins over speed/brevity/modularity).
2. **`high`**: `typescript-strict-guardrails`, `clean-architecture-boundaries`.
3. **`medium`**: `anti-bloat-and-modularity`, `token-efficiency`.

## 4. Shared / Complementary Skill Pairs

- `owasp-llm-top-10` → links to `prompt-injection-defense`, `rag-data-leakage-prevention`, `agent-tool-guardrails`, `ai-security-quality-checks`, `llm-red-teaming`.
- `living-blueprint-tracker` (lightweight `.app-spec.md`) vs `vibe-coding-documentation` (full repo docs, test matrices, changelog, handoff).
- `git-vibe-checkpoint` (ephemeral rollbacks) vs `git-commit-quality` (Conventional Commits for PRs/history).
- `web-trust-and-compliance` is shared by `production-launch-pack` and `web-security-pack` (intentional reuse, not duplication).
- `sentry` MCP is shared by `fullstack-quality-pack` and `web-security-pack`.

## 5. New Bundle Coverage (Added)

- `ai-security-pack` bundles all 6 `ai-security` skills + `sentry` + `security-auditor` + `security-and-secret-hygiene`.
- `vibe-coding-pack` bundles `living-blueprint-tracker`, `vibe-coding-documentation`, `git-vibe-checkpoint`, `vibe-ui-delight`, `env-secret-safety` + `chrome-devtools` + `qa-engineer` + `anti-bloat-and-modularity` + `token-efficiency`.
- `backend-api-pack` bundles `api-design-rest`, `database-migrations-safety`, `dockerfile-best-practices`, `observability-and-logging`, `auth-and-session-security`, `test-coverage-guidance` + `postgres` / `redis` / `fetch` + `code-reviewer` + `clean-architecture-boundaries` + `security-and-secret-hygiene`.
- Standalone MCPs (`stripe`, `supabase`, `docker`, `linear`, `github`, `playwright`) remain opt-in so teams only connect services they actually run.
