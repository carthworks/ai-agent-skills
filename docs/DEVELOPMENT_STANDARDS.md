# Development Standards

Universal engineering baseline applied across coding skills, subagents, scripts, and maintenance work in this repository (do not force irrelevant coding boilerplate onto non-coding docs).

1. **Project Traceability**: Record program name, description, status, version, verified dates (ISO 8601), owner/team (`TBD` if unverified), stack, repository URL, local commit hash/date, and push status (`Not available from local Git metadata` when unverifiable).
2. **Code Understanding**: Keep functions cohesive; document purpose, parameters, return values, errors, side effects, and security constraints where non-obvious. Use comments to explain *why*, never syntax.
3. **Documentation Accuracy**: Keep `README.md`, `docs/*.json`, `docs/index.html`, and architecture docs synchronized via `npm run generate`.
4. **Truthful Verification**: Run relevant validation suites, linters, syntax checks, and builds. Label checks accurately as static validation, simulated/script test, or live integration test. Never report unexecuted checks as passing.
5. **Security & Privacy**: Zero hardcoded secrets; least-privilege defaults; env-only token passing; human confirmation before destructive or irreversible actions.
6. **Handoff Format**: Report files changed, behavior updated, tests executed and exact results, known issues/risks, Git commit/push evidence, and concrete next actions.
