# Performance & Context-Efficiency Report

## 1. Progressive Disclosure — Skill Initial Load Reduction

Measured directly on `SKILL.md` files before vs after refactoring the 4 largest skills into concise entrypoints + routed `references/*.md`:

| Skill | Before (`SKILL.md`) | After (`SKILL.md`) | Reduction | Reference Files |
|---|---:|---:|---:|---:|
| `ai-security-quality-checks` | 861 lines / 23.2 KB | 92 lines / 4.8 KB | **-79%** (KB) | 3 |
| `web-trust-and-compliance` | 286 lines / 19.3 KB | 106 lines / 6.4 KB | **-67%** (KB) | 3 |
| `vibe-coding-documentation` | 483 lines / 17.0 KB | 93 lines / 5.7 KB | **-66%** (KB) | 2 |
| `vibe-ui-delight` | 362 lines / 13.8 KB | 99 lines / 6.4 KB | **-54%** (KB) | 1 |
| **Subtotal (4 refactored)** | **1,992 lines / 73.3 KB** | **390 lines / 23.3 KB** | **-68%** (KB) | **9** |

Promotional `Quick Install into any project` banners were also stripped from 4 `SKILL.md` files (`git-vibe-checkpoint`, `developer-console-signature`, `living-blueprint-tracker`, `vibe-ui-delight`).

## 2. Runtime & Build Performance Improvements

- **Cached Cross-Encoder (`ai-security-quality-checks`)**: Wrapped `CrossEncoder(...)` initialization in `@functools.lru_cache(maxsize=1)` instead of reloading the model on every validation call.
- **Bounded Retry Prompts (`ai-security-quality-checks`)**: Kept `original_prompt` immutable so retry loops never compound prompt token length exponentially.
- **Docker Layer Size (`dockerfile-best-practices`)**: Replaced `RUN chown -R appuser:appgroup /app` with `COPY --chown=appuser:appgroup`, preventing full duplicate writable layer copies.
- **Reduced Motion Rendering (`docs/index.html`)**: Both the 3D globe canvas and animated dynamic favicon now honor `prefers-reduced-motion: reduce`, eliminating continuous `requestAnimationFrame` loops for affected users.
- **Dynamic Installers (`scripts/install.sh`, `scripts/install.ps1`)**: Eliminated manual menu maintenance and added `--dry-run` / offline `--uninstall` / `--with-deps` plugin resolution.
- **CI Speed (`.github/workflows/validate.yml`)**: Removed redundant bash `find` + per-file Node process spawn loop (all YAML parsing already happens in a single `validate-skills.js` invocation).
