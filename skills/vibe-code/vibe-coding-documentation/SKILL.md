---
name: vibe-coding-documentation
description: |
  Enforces clear documentation, useful code comments, meaningful test cases,
  and project traceability during AI-assisted software development. Use when
  creating, modifying, reviewing, or handing off code across a project.
  Do NOT use for lightweight single-file session scratchpads — use
  living-blueprint-tracker instead, or for one-line trivial edits.
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - vibe-coding
    - documentation
    - testing
    - traceability
    - handoff
    - changelog
---

# Vibe Coding: Documentation, Testing & Traceability Standard

## Purpose

Build software that another developer can understand, test, maintain, and safely extend without reverse-engineering the codebase. Generated code is not complete merely because it runs — every meaningful change needs accurate documentation, tests, comments, and traceability.

## Core Rules

1. **Understand before changing.** Inspect repository structure, package manifests, conventions, architecture, tests, and Git status before editing.
2. **Do not invent facts.** Never fabricate owners, team names, dates, versions, test results, deployment status, or Git push information. Use `TBD`, `Not run`, or `Not verifiable`.
3. **Document actual behavior.** Documentation and comments must match implementation; update them when behavior changes.
4. **Test behavior.** Verify inputs, outputs, side effects, errors, permissions, and user-visible behavior.
5. **Keep comments useful.** Explain intent, constraints, non-obvious decisions, and risks — never narrate obvious syntax.
6. **Keep changes focused.** Do not rewrite unrelated code or add frameworks solely to satisfy this standard.
7. **Verify before claiming.** Run relevant tests, linters, type checks, and builds where available. Report exactly what ran and what did not.
8. **Preserve secrets.** Never put passwords, API keys, tokens, private keys, personal data, or production credentials in docs, comments, fixtures, or logs.

## Progressive Reference Routing

Read only the reference file relevant to the current task:

| Read this | When |
|---|---|
| [references/project-docs-and-metadata.md](references/project-docs-and-metadata.md) | Creating/updating `PROJECT_OVERVIEW.md`, `README.md`, `ARCHITECTURE.md`, `SYSTEM_FLOWS.md`, Git date metadata, JSDoc/docstrings, or code comments. |
| [references/testing-traceability-and-handoff.md](references/testing-traceability-and-handoff.md) | Designing test cases/matrices, updating `CHANGELOG.md`, recording release traceability, or producing the final handoff report. |

## AI-Assisted Development Workflow

### Phase A — Inspect
1. Read README, repository instructions, and relevant docs.
2. Inspect folder structure and dependency manifests.
3. Locate relevant functions, components, routes, models, and tests.
4. Inspect `git status` and recent commits. Do not overwrite uncommitted user changes.
5. Note missing or conflicting documentation.

### Phase B — Plan
Briefly state objective, expected behavior, files/modules likely to change, data flow, dependencies, validation/error handling, tests, doc updates, risks, and assumptions. Ask one focused question if missing requirements materially affect correctness or safety; otherwise state a conservative assumption.

### Phase C — Implement
Follow existing architecture and conventions. Use descriptive names and cohesive functions. Add validation, explicit error handling, useful function documentation, and intent comments. Avoid unnecessary abstractions, dependencies, unrelated refactoring, or silent API/schema/permission changes.

### Phase D — Test
Add/update automated tests. Run focused tests, then the broader relevant suite plus lint, formatting, type checks, and build where configured. Record exact commands and outcomes. Never claim tests passed if they were not run.

### Phase E — Document
Update only applicable docs: README/setup, project overview, architecture/flow docs, function comments, API/data-model docs, test strategy/cases, and changelog.

### Phase F — Review & Handoff
Review the diff for unrelated changes, secrets, missing tests, stale docs, breaking changes, migrations, sensitive logging, unhandled promises, resource leaks, and unsafe defaults. Produce the handoff report defined in [references/testing-traceability-and-handoff.md](references/testing-traceability-and-handoff.md).

## Tailor to Project Size & Risk

| Tier | Minimum Deliverables |
|---|---|
| **Small prototype** | README, metadata, useful function comments, focused tests |
| **Team application** | Project overview, architecture, system flows, module/API docs, test strategy, changelog, handoff |
| **Production / sensitive** | Add threat modeling, access-control tests, migration/rollback plans, observability, runbooks, and review requirements |

## Definition of Done

- [ ] Implementation matches the requirement.
- [ ] Relevant functions and flows are understandable with accurate public/complex-function docs.
- [ ] Comments explain intent, constraints, or non-obvious decisions — not syntax.
- [ ] Success, validation, boundary, and failure cases are covered by appropriate tests.
- [ ] Tests/checks ran and results are reported truthfully (never fabricated).
- [ ] Applicable architecture, flow, API, setup, and changelog docs are updated.
- [ ] No secrets or sensitive data were introduced.
- [ ] Git changes are reviewed; unrelated work is preserved.
- [ ] Unknown metadata, commit, and push status remain explicitly marked unknown/unverifiable.

> The goal is not maximum documentation volume — it is accurate, discoverable documentation that lets the next developer understand what the system does, why it works this way, how to verify it, and what changed.
