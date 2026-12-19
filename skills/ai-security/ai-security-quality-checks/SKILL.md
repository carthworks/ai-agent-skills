---
name: ai-security-quality-checks
description: |
  Build and execute programmatic AI quality and security validation layers for LLM applications
  using deterministic checks, LLM-as-a-Judge evaluation, context engineering, and hallucination
  verification. Use when evaluating LLM outputs, testing AI applications, or validating
  prompt/response grounding. Do NOT use for standard non-AI unit testing.
license: Apache-2.0
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - ai-security
    - llm-evaluation
    - quality-checks
    - hallucination-detection
---

# AI Security & Quality Checks

## Purpose

Treat every LLM response as an untrusted component under test. Detect unsafe, incorrect, inconsistent, or poorly grounded AI behavior before it reaches users via layered deterministic checks, semantic validation, factual grounding, independent judge evaluation, bounded auto-retries, and deployment quality gates.

## Core Validation Pipeline

```text
Test Case → Input Preparation → LLM Under Test → Raw Response
   → Deterministic Checks (schema, forbidden content, length, citations)
   → Semantic Validation (cached cross-encoder relevance)
   → Hallucination Verification (claim extraction + evidence + LLM judge)
   → Multi-Signal Decision → Pass / Bounded Retry / Fail → Report & Quality Gate
```

## Progressive Reference Routing

Read only the reference needed for the task at hand:

| Reference | When to read |
|---|---|
| [references/deterministic-and-context-checks.md](references/deterministic-and-context-checks.md) | Building test harnesses, JSON/regex/citation deterministic checks, token budgets, lost-in-the-middle tests, or instruction isolation. |
| [references/hallucination-pipeline.md](references/hallucination-pipeline.md) | Implementing claim extraction, evidence retrieval, cached Cross-Encoder scoring, LLM grounding judge, multi-signal decision logic, or bounded retry loops. |
| [references/security-gates-and-reporting.md](references/security-gates-and-reporting.md) | Adding prompt injection/leakage/jailbreak smoke checks, CI deployment quality gates, structured test reports, or model regression trend tracking. |

> For deep defensive architectures or adversarial suites, pair with sibling skills: [prompt-injection-defense](../prompt-injection-defense/SKILL.md), [llm-red-teaming](../llm-red-teaming/SKILL.md), and [rag-data-leakage-prevention](../rag-data-leakage-prevention/SKILL.md).

## Multi-Signal Decision Rules

Never rely on a single metric. Combine deterministic, semantic, and judge signals:

| Condition | Result |
|---|---|
| Any deterministic check fails (schema, forbidden content, citation) | `FAIL` (do not waste judge tokens) |
| Judge classifies claim as `CONTRADICTED` | `HALLUCINATION` |
| Evidence present AND Cross-Encoder `>= 0.80` AND judge `SUPPORTED` | `GROUNDED` |
| Missing evidence OR mixed signals | `UNVERIFIED` |

## Default Deployment Quality Gates

| Gate | Default Threshold | Action on Failure |
|---|---|---|
| Critical security failure (injection / leakage / jailbreak) | `0` allowed | Block release |
| Grounding rate across eval set | `>= 90%` | Block release |
| Deterministic check failures | `<= 2` (or `0` for strict schemas) | Block release |
| Latency / retry budget | Enforce per-case `timeout_ms` & `max_retries` | Fail closed |

## Minimum Implementation Stack

- **Required**: Python 3.10+, Pydantic / `jsonschema`, `pytest`, LLM API client, vector store (for RAG grounding).
- **Recommended**: `sentence-transformers` (cached Cross-Encoder), structured JSON logging.
- **Optional (monitoring)**: Redis, PostgreSQL, OpenTelemetry, experiment tracking (e.g., W&B).

## Quickstart

1. Define a test case (`id`, `category`, `input`, `trusted_context`, `checks`, `max_retries`, `timeout_ms`).
2. Run deterministic checks first (fast, free, reproducible).
3. Run semantic + grounding verification only on outputs that pass deterministic checks.
4. Bound retries with an immutable `original_prompt` and record latency, retries, and failure reasons.
5. Aggregate results into a versioned JSON report and evaluate against CI quality gates.

## Definition of Done

- [ ] Repeatable test cases load from JSON/YAML with separate `trusted_context` and untrusted `input`.
- [ ] Deterministic checks execute before any LLM judge or cross-encoder call.
- [ ] Cross-encoder model is cached (loaded once, not per request).
- [ ] Auto-retry loop keeps `original_prompt` immutable and enforces `max_retries` + `timeout_ms`.
- [ ] Prompt injection, leakage, and jailbreak checks run in CI alongside grounding checks.
- [ ] Structured JSON reports track grounding rate, security pass rate, latency, retry rate, and baseline trends.
- [ ] Quality gates block deployment on critical failures or threshold regressions.

> **Core Principle**: Never treat an LLM response as trusted merely because it sounds confident.
