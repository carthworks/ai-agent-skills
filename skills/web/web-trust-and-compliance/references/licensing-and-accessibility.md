# Intellectual Property, Licensing & Accessibility

Reference for `web-trust-and-compliance`. Read when auditing assets, fonts, third-party trademarks, open-source dependencies, or WCAG 2.1 AA accessibility.

## 1. Intellectual Property & Asset Licensing
- **Fonts**: Confirm web font licenses (SIL Open Font License, Google Fonts, Adobe Fonts, or commercial license covering domains/pageviews).
- **Images, Vectors & Icons**: Verify stock photos, illustrations, and icon packs (Heroicons, Lucide, FontAwesome, Unsplash, Freepik) comply with license and attribution requirements. Replace unlicensed or watermarked assets.
- **Third-Party Trademarks**: Include proper notices (`®` / `™`) and avoid infringing partner/vendor logos without permission.
- **Code Dependencies**: Audit dependency licenses (e.g., `license-checker` for Node, `pip-licenses` for Python) to flag copyleft/GPL conflicts in proprietary commercial distributions.

## 2. Baseline Accessibility (WCAG 2.1 AA)
- **Alt Text**: All informative `<img>`, `<svg>`, and graphics need accurate `alt` text; purely decorative graphics use `alt=""` or `aria-hidden="true"`.
- **Color Contrast**: Minimum `4.5:1` for normal text, `3:1` for large text and interactive UI components.
- **Keyboard Navigation**: Full operability via `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`; visible `:focus-visible` outlines; logical tab order; zero keyboard traps.
- **Form Accessibility**: Every form input has an explicitly associated `<label>` or `aria-label` plus accessible error messages (`aria-describedby` / `aria-invalid`).
