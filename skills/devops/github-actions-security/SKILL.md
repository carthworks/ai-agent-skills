---
name: github-actions-security
description: |
  Guides hardening GitHub Actions workflows against supply-chain attacks, script
  injection, token over-privilege, and cache poisoning. Covers full SHA pinning,
  least-privilege permissions, OIDC cloud federation, safe pull_request_target
  handling, and Dependabot hygiene. Use when creating, auditing, or updating
  `.github/workflows/*.yml`. Do NOT use for Dockerfile hardening (use
  dockerfile-best-practices) or commit message rules (use git-commit-quality).
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - github-actions
    - ci-cd
    - devops
    - supply-chain
    - security
---

# GitHub Actions Security Hardening

## Non-Negotiables

1. **Least-privilege `permissions:`**: Declare `permissions: {}` or `contents: read` at the workflow level and elevate only on individual jobs that require write access.
2. **Pin third-party actions to full commit SHAs**: Mutable tags (`@v4`, `@main`) can be silently overwritten.
3. **Never interpolate untrusted `${{ github.event.* }}` inside `run:`**: Route through `env:` variables to prevent shell script injection.

## Secure Workflow Baseline

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@<40-char-commit-sha> # v4.x.x
        with:
          persist-credentials: false
```

## Prevent Script Injection

```yaml
# ❌ Vulnerable: PR title containing `$(...)` executes arbitrary shell commands
- run: echo "PR Title: ${{ github.event.pull_request.title }}"

# ✅ Safe: passed via environment variable and double-quoted
- env:
    PR_TITLE: ${{ github.event.pull_request.title }}
  run: printf 'PR Title: %s\n' "$PR_TITLE"
```

## High-Risk Triggers & Auth

- **`pull_request_target`**: Runs with repository write permissions and secrets even for fork PRs. **Never** check out and execute untrusted fork code (`ref: ${{ github.event.pull_request.head.sha }}`) inside `pull_request_target`. Split untrusted builds (`pull_request`) from privileged commenting/labeling (`workflow_run`).
- **Cloud auth**: Prefer **OIDC federation** (`permissions: id-token: write` + short-lived assumed roles) over long-lived static `AWS_SECRET_ACCESS_KEY` or service account JSON secrets.
- **Dependency caching**: Avoid sharing writable caches between untrusted fork PRs and protected `main` releases (prevents cache poisoning).
- **Automated updates**: Enable Dependabot (`package-ecosystem: github-actions`) so SHA-pinned actions receive automated PR bumps.
- **Runners**: Never attach self-hosted runners to public repositories where forks can trigger arbitrary code execution.

## Audit Checklist

- [ ] Top-level `permissions:` restricted to minimum (`contents: read` or `{}`).
- [ ] All third-party `uses:` actions pinned to 40-char commit SHAs with version comments.
- [ ] `persist-credentials: false` on `actions/checkout` when pushing is not needed.
- [ ] No untrusted `${{ github.event.* }}` expressions interpolated directly in `run:` scripts.
- [ ] No untrusted PR checkout/execution inside `pull_request_target`.
- [ ] Cloud deploys use OIDC instead of static long-lived keys where supported.
- [ ] Jobs specify `timeout-minutes` to avoid runaway billing/DoS.
- [ ] `GITHUB_TOKEN` and secrets are never echoed or uploaded in workflow artifacts.
