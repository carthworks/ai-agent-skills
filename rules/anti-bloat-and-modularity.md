---
name: anti-bloat-and-modularity
category: architecture
description: Prevents monolith file bloat and spaghetti architecture during vibe coding by enforcing file size limits, component splitting, and custom hook extraction.
priority: medium
scope:
  - frontend
  - react
  - vibe-coding
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - anti-bloat
    - modularity
    - refactoring
    - component-splitting
    - clean-code
---

# Anti-Bloat & Modularity Guardrails

> **Precedence**: `medium` — yields to `critical` security and `high` correctness/architecture rules. Do not split tightly coupled code into trivial one-line files solely to satisfy line counts.

## The Vibe Coding Anti-Pattern
During rapid AI generation, agents often dump data fetching, modals, forms, and inline styles into a single oversized "god component," causing cascading re-renders, fragile state, and poor context efficiency.

## Core Guardrail Rules

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        MODULAR COMPONENT ARCHITECTURE                  │
├────────────────────────────┬───────────────────────────────────────────┤
│ 1. Component Shell (<250L) │ Pure presentation, composition, styling   │
├────────────────────────────┼───────────────────────────────────────────┤
│ 2. Custom Hooks (`useX`)   │ State machine, effect triggers, data calls│
├────────────────────────────┼───────────────────────────────────────────┤
│ 3. Types & Schemas         │ Zod schemas, TypeScript interfaces        │
├────────────────────────────┼───────────────────────────────────────────┤
│ 4. Extracted Subviews      │ Modals, list items, headers, drawer panels│
└────────────────────────────┴───────────────────────────────────────────┘
```

1. **The 250-Line Threshold**: Split UI component files exceeding **250 lines** before adding major new features (first extract logical subviews, then extend).
2. **Custom Hook Extraction**: When a component accumulates >3 `useState` hooks or multiple coordinated `useEffect` listeners, extract them into a focused hook (e.g., `useProjects`).
3. **Sub-Component Colocation**: Place complex modals, rows, and action menus next to their parent component (e.g., `components/project-card/`).
4. **Zero Inline Mock Dumps**: Move multi-kilobyte mock fixtures to `fixtures/` or `mocks/`, never inside UI components.
