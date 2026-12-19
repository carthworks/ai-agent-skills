# Quality Scorecard — Before vs After

## Scoring Weights
- **Correctness**: 20%
- **Security**: 20%
- **Reliability**: 15%
- **Functionality**: 15%
- **Performance**: 10%
- **Documentation**: 10%
- **Maintainability**: 10%

> Scores are conservative engineering assessments grounded strictly in static, schema, and script evidence (live external MCPs and third-party IDE activations are scored conservatively where unverified).

## 1. Ecosystem Aggregate Summary

| Pillar | Count | Initial Avg | Final Avg | Delta | Key Drivers |
|---|---:|---:|---:|---:|---|
| Skills | 22 | 7.1 | 8.8 | +1.7 | Progressive disclosure (-68% on 4 bloated skills), bug/security fixes, 22/22 tags & negative triggers |
| MCP Servers | 12 | 6.1 | 8.2 | +2.1 | Deprecated/nonexistent packages replaced, Docker sandbox for GitHub, read-only defaults, zero CLI secrets |
| Specialist Subagents | 3 | 6.8 | 8.7 | +1.9 | Dependency maps, delegation bounds, tool safety/approval gates, `agent.json`/`AGENT.md` parity checks |
| Behavioral Rules | 5 | 6.9 | 8.8 | +1.9 | `rule.schema.json`, `validate-rules.js`, precedence/scope metadata, cross-skill consistency |
| Composite Plugins | 3 | 6.8 | 8.8 | +2.0 | Full path verification in validator, updated READMEs with workflow/env/security, synced `.agents/` |
| Installers & CI/Website | 5 | 6.2 | 8.6 | +2.4 | Dynamic discovery, `--with-deps`/`--dry-run`/`--uninstall`, `vm.Script` gate, a11y, least-priv CI |
| **Overall Stack** | **50** | **6.7** | **8.6** | **+1.9** | Verified static/schema baseline; live MCP/IDE tests remain open |

## 2. Skills Scorecard (22)

| Skill | Init | Final | Evidence / Changes |
|---|---:|---:|---|
| `agent-tool-guardrails` | 6.8 | 8.9 | Fixed `startswith` path traversal bypass, exact tuple shell allowlist, hardened SQL checks |
| `ai-security-quality-checks` | 6.2 | 8.9 | `-79%` initial load via 3 refs, cached `CrossEncoder`, immutable retry prompt, fixed smoke-check bug |
| `llm-red-teaming` | 7.0 | 8.6 | Added runnable `@pytest.mark.parametrize` test + fail-closed `json.loads` |
| `owasp-llm-top-10` | 6.8 | 8.8 | Added missing LLM03/04/07/09 playbooks + sibling skill links |
| `prompt-injection-defense` | 7.0 | 8.8 | Nonce-scoped delimiters prevent nested-tag escape; removed unused `import html` |
| `rag-data-leakage-prevention` | 6.8 | 8.7 | UTC dynamic timestamp, fixed email regex typo, migrated Qdrant to `query_points` |
| `code-review-checklist` | 7.6 | 8.7 | Added `metadata.tags` and negative trigger |
| `dockerfile-best-practices` | 6.8 | 8.8 | Removed invalid `npm ci --frozen-lockfile`, `node:22-alpine`, `COPY --chown` |
| `git-commit-quality` | 7.4 | 8.7 | Husky v9 update, added tags & negative trigger |
| `git-vibe-checkpoint` | 6.8 | 8.7 | Fixed Bash alias→function, prohibited `git clean -fdx`, confirmation gate, removed promo banner |
| `env-secret-safety` | 6.6 | 8.9 | Fixed Python `SyntaxError`, `.env.*` + `!.env.example`, tags & negative trigger |
| `test-coverage-guidance` | 7.5 | 8.7 | Added tags & negative trigger cross-referencing `ai-security-quality-checks` |
| `typescript-strict-mode` | 6.9 | 8.9 | Removed `(data as any)` in `unknown` snippet, `skipLibCheck: true`, `never` exhaustiveness |
| `vibe-coding-documentation` | 5.2 | 8.8 | Converted stray `.md` to valid schema folder + 2 refs (`-66%` initial load) |
| `api-design-rest` | 7.3 | 8.8 | Fixed `PATCH` idempotency, RFC 9110 `422`, RFC 9457, `Idempotency-Key` |
| `developer-console-signature` | 6.6 | 8.6 | Fixed 5→6 pillars, removed personal hardcoded email, typed `window`, removed promo banner |
| `fullstack-refactor-and-audit` | 8.0 | 8.9 | Fixed 4→5 states heading, added explicit approval before `git push` |
| `living-blueprint-tracker` | 7.4 | 8.7 | Removed promo banner, clarified boundary vs `vibe-coding-documentation` |
| `nextjs-performance` | 6.8 | 8.8 | Next.js 15+ fetch caching, static blur import, `import dynamic` + Client Component caveat |
| `production-web-app-launch` | 8.1 | 9.0 | Fixed 4→5 states heading, added tags & negative trigger; synced `.agents/` |
| `vibe-ui-delight` | 6.5 | 8.7 | Added missing Pillar 5, `prefers-reduced-motion`, 1 ref (`-54%` initial load) |
| `web-trust-and-compliance` | 7.0 | 8.8 | `-67%` initial load via 3 routed reference files |

## 3. MCP Servers Scorecard (12)

*(Capped below 9.0 where live external execution was not performed in this environment.)*

| MCP | Init | Final | Evidence / Changes |
|---|---:|---:|---|
| `fetch` | 7.6 | 8.2 | Valid schema, zero secrets; live fetch not run |
| `stripe` | 7.4 | 8.0 | Env-only key, test-mode description; live Stripe not run |
| `chrome-devtools` | 6.8 | 8.3 | Fixed `officialUrl` to `ChromeDevTools/chrome-devtools-mcp` |
| `playwright` | 4.8 | 8.4 | Migrated off deprecated Puppeteer server to `@playwright/mcp@latest` |
| `postgres` | 5.8 | 8.1 | Removed literal `user:password@localhost` in `args`; enforced read-only framing |
| `redis` | 6.0 | 8.0 | Removed literal `redis://localhost` default; added read-only ACL framing |
| `supabase` | 5.2 | 8.3 | Migrated to `@supabase/mcp-server-supabase@latest --read-only` + official URL |
| `cloudflare` | 7.4 | 8.0 | Env-only tokens; live Cloudflare not run |
| `docker` | 4.2 | 8.1 | Replaced nonexistent npm pkg with `uvx mcp-server-docker` |
| `github` | 5.0 | 8.5 | Migrated off deprecated npm pkg to hardened Docker image (`--read-only`, `--cap-drop=ALL`) |
| `linear` | 7.3 | 8.0 | Env-only key; live Linear not run |
| `sentry` | 5.5 | 8.4 | Removed `--auth-token` secret flag from CLI `args` |

## 4. Subagents (3), Rules (5) & Plugins (3)

| Component | Type | Init | Final | Evidence / Changes |
|---|---|---:|---:|---|
| `code-reviewer` | Agent | 7.0 | 8.8 | Deps, delegation bounds, read-only guarantee, parity validated |
| `qa-engineer` | Agent | 6.7 | 8.6 | Scoped `run_command`, approval gates, honest `NOT VERIFIED` criteria |
| `security-auditor` | Agent | 6.8 | 8.7 | AI security skill links, no-echo secret rule, CVSS triage format |
| `security-and-secret-hygiene` | Rule | 7.1 | 9.0 | `critical` priority, `.env.*` alignment, env-only MCP secrets |
| `typescript-strict-guardrails` | Rule | 7.0 | 8.8 | `high` priority, `@ts-expect-error`, `never` exhaustiveness |
| `clean-architecture-boundaries` | Rule | 7.0 | 8.8 | `high` priority, clean ASCII, small-app pragmatism |
| `anti-bloat-and-modularity` | Rule | 6.8 | 8.6 | `medium` priority, clean ASCII, precedence clarification |
| `token-efficiency` | Rule | 6.7 | 8.7 | `medium` priority, cross-agent tool naming, progressive disclosure rule |
| `fullstack-quality-pack` | Plugin | 6.5 | 8.8 | Fixed missing README skill, workflow/env/security docs, disk validation |
| `production-launch-pack` | Plugin | 6.9 | 8.8 | Workflow/env/security docs, disk validation |
| `web-security-pack` | Plugin | 7.0 | 8.9 | Workflow/env/security docs, `critical` rule precedence, disk validation |
