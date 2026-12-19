# Release Process

1. **Version Bumps**
   - `v1` → `v1.1`: Non-breaking improvements, bug fixes, progressive-disclosure refactors, security hardening.
   - `v1.x` → `v2`: Breaking changes to component name, folder path, required env vars, or activation contract.
2. **Changelog**
   - Record all user-visible changes under `## [Unreleased]` in `CHANGELOG.md`, then cut a dated section (`YYYY-MM-DD`) on release.
3. **Validation & Build**
   - Run `npm run build` and confirm all 6 validation suites exit `0` and `docs/*.json` + `docs/index.html` are freshly generated.
   - Check `git status` and `git diff` to ensure no secrets or stray files are staged.
4. **Commit & Tag**
   - Commit using Conventional Commits (e.g., `chore(release): prepare v1.1.0`).
   - Tag release only after maintainer approval (`git tag v1.1.0`).
5. **Deployment**
   - Pushing to `main` (or `master`) triggers `.github/workflows/validate.yml` and `.github/workflows/pages.yml` to publish `docs/` to GitHub Pages.
6. **Rollback**
   - Revert the offending commit via `git revert <hash>` and re-push to trigger a clean Pages rebuild.
