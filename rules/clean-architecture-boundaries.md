---
name: clean-architecture-boundaries
category: architecture
description: Architectural separation of concerns separating UI presentation, domain business logic, and infrastructure/data access layers.
priority: high
scope:
  - fullstack
  - backend
  - frontend
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - architecture
    - clean-code
    - boundaries
    - domain-driven
---

# Clean Architecture Boundaries

> **Precedence**: `high` — applies to application architecture and refactoring. Yields to `security-and-secret-hygiene` (`critical`); guides `anti-bloat-and-modularity` (`medium`). Complements `fullstack-refactor-and-audit`.

## Core Layers & Isolation

```text
┌────────────────────────────────────────────────────────┐
│ 1. Presentation Layer (React / UI / Components)        │
│    - Pure rendering, UI state, accessible markup       │
├────────────────────────────────────────────────────────┤
│ 2. Application & Domain Layer (Hooks, Services, Logic) │
│    - Business validation, transformations, calculations│
├────────────────────────────────────────────────────────┤
│ 3. Infrastructure & Data Layer (API / DB / Storage)    │
│    - DB queries, ORM calls, HTTP client, external SDKs │
└────────────────────────────────────────────────────────┘
```

## Directives
1. **No Data Access in UI**: UI components must never query databases, invoke raw SQL, or access server credentials directly.
2. **Thin Transport Controllers**: API routes and Server Actions validate input, authorize the caller, and delegate business logic to domain services.
3. **Dependency Inversion**: High-level domain modules depend on typed interfaces/contracts, not low-level database drivers or vendor SDKs.
4. **Small-App Pragmatism**: For trivial single-page prototypes, logical module boundaries suffice — avoid creating empty ceremonial folders.
