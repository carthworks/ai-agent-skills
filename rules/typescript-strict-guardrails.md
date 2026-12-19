---
name: typescript-strict-guardrails
category: quality
description: Strict TypeScript rules prohibiting any, enforcing discriminated unions, runtime schema validation (Zod), and exhaustive type guards.
priority: high
scope:
  - typescript
  - nextjs
  - react
  - node-ts
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - typescript
    - types
    - strict
    - quality
---

# TypeScript Strict Guardrails

> **Precedence**: `high` — applies to all TypeScript code. Yields only to `security-and-secret-hygiene` (`critical`) in conflicts. Complements the `typescript-strict-mode` skill.

## Core Requirements

1. **Zero `any` Policy**:
   - The `any` type is forbidden. Use `unknown` with type narrowing or generic type parameters.
   - Prefer `@ts-expect-error` with an issue/reason comment over `@ts-ignore` so fixed errors fail compilation instead of going stale.
2. **Discriminated Unions for State**:
   - Model asynchronous state using tagged unions (`status: 'idle' | 'loading' | 'success' | 'error'`) rather than multiple optional booleans.
3. **Runtime Boundary Validation**:
   - Validate all external inputs (API payloads, query parameters, webhooks, `.env` vars) at the application boundary using Zod, Valibot, or ArkType.
4. **Exhaustive Matching**:
   - Use a `never` exhaustiveness check (`const _exhaustive: never = value; return _exhaustive;`) in `switch` statements so unhandled union members fail at compile time.
