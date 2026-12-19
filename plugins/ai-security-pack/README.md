# AI Security Pack

End-to-end LLM and agentic security suite covering OWASP LLM01–LLM10, prompt-injection defense, tool blast-radius containment, RAG ACL/DLP isolation, adversarial red-teaming, and automated eval quality gates.

## Included Components
- **Skills (6)**: `owasp-llm-top-10`, `prompt-injection-defense`, `agent-tool-guardrails`, `rag-data-leakage-prevention`, `llm-red-teaming`, `ai-security-quality-checks`
- **MCPs (1)**: `mcps/quality/sentry`
- **Subagents (1)**: `agents/security-auditor`
- **Rules (1)**: `rules/security-and-secret-hygiene.md` (`critical`)

## Recommended Workflow / Execution Order
1. Apply `security-and-secret-hygiene` (`critical`) across all prompts, tools, and configs.
2. Threat-model the application against `owasp-llm-top-10`.
3. Harden input/output pipelines (`prompt-injection-defense`), RAG boundaries (`rag-data-leakage-prevention`), and tool permissions (`agent-tool-guardrails`).
4. Build CI deterministic + grounding + security gates (`ai-security-quality-checks`).
5. Run adversarial suites (`llm-red-teaming`) and delegate final review to `security-auditor`.

## Required Environment Variables (MCPs)
- `SENTRY_AUTH_TOKEN` — Optional; required only if enabling `sentry` MCP (pass via `env`, never CLI flags).

## Security Boundaries
- Never run red-team probes against third-party systems without authorization.
- Never print raw secrets or user PII in evaluation reports or logs.

## Install
```bash
curl -fsSL https://raw.githubusercontent.com/carthworks/ai-agent-skills/main/scripts/install.sh | bash -s -- --with-deps plugins/ai-security-pack
```
