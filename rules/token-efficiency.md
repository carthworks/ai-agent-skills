---
name: token-efficiency
category: efficiency
description: Universal rules for minimizing token consumption, enforcing surgical diffs, avoiding redundant reads, and streamlining agent responses.
priority: medium
scope:
  - all-agents
  - all-projects
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - tokens
    - efficiency
    - performance
    - agent-behavior
---

# Token Efficiency & Context Economy Rules

> **Precedence**: `medium` — never omit necessary verification, security checks, or critical error context just to save tokens. Security (`critical`), correctness, and truthfulness always outrank brevity.

## Behavioral Directives

1. **Surgical Diffs Only**:
   - Do not rewrite whole unmodified files when a targeted edit/patch suffices.
   - Produce concise, minimal diff blocks or line replacements.
2. **Context-Conscious Exploration**:
   - Use bounded line ranges when reading large files (e.g., `read_file`/`view_file` with start/end lines).
   - Use targeted pattern searches (e.g., `grep_search`, `rg`, `Select-String`) rather than recursively reading entire directories.
3. **No Redundant Summaries**:
   - Avoid restating full artifact contents or narrating boilerplate line-by-line.
   - Summarize *what changed*, *why*, and *verification outcome* concisely.
4. **Tool Result Conservation**:
   - Do not paste long raw logs verbatim when a focused excerpt or summary captures the evidence.
   - Load skill `references/` files selectively via progressive disclosure — read only what the task requires.
