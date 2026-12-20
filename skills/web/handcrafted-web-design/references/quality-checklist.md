# Website Quality Checklist

Reference for `handcrafted-web-design`. Run before reporting completion and mark unexecuted browser/runtime checks honestly as unverified.

## Strategy & Content
- [ ] Audience and primary user task are clear.
- [ ] Value proposition is concrete, accurate, and free of vague filler slogans.
- [ ] Page structure answers real visitor questions.
- [ ] Claims, stats, testimonials, and credentials are verified (never fabricated).
- [ ] CTAs have descriptive labels and working destinations.

## Visual Design
- [ ] Project-specific creative direction documented and visibly reflected.
- [ ] Typography is consistent, scaled responsively, and readable (`55–75ch` body measure).
- [ ] Color contrast meets WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` large text and UI components).
- [ ] Layout rhythm varies meaningfully (not consecutive identical card grids).
- [ ] Imagery is relevant, sharp, and intentionally cropped across breakpoints.
- [ ] Cards, borders, shadows, textures, and icons serve a clear purpose.
- [ ] Result does not resemble an untouched template or generic AI landing page.

## UX & Interaction
- [ ] Navigation labels are clear and primary user journeys are friction-free.
- [ ] Forms validate inline and show clear, helpful feedback.
- [ ] All links, buttons, menus, dialogs, tabs, accordions, and filters actually work.
- [ ] Interactive states implemented: hover, active, `focus-visible`, disabled, loading, empty, success, error.
- [ ] Zero deceptive patterns or unexpected interactions.

## Responsive
- [ ] Small mobile (`360–390px`) verified with zero horizontal overflow.
- [ ] Tablet, desktop, and wide desktop breakpoints composed intentionally.
- [ ] Touch targets meet `>= 44×44px` minimum on interactive controls.
- [ ] Content order and image crops adapt cleanly at every breakpoint.

## Accessibility
- [ ] Semantic landmarks (`header`, `nav`, `main`, `footer`) and logical heading hierarchy.
- [ ] Full keyboard operability with clearly visible focus outlines.
- [ ] Explicit form `<label>` associations and accessible error messages (`aria-describedby` / `aria-invalid`).
- [ ] Meaningful `alt` text on informative images; `alt=""` / `aria-hidden="true"` on decorative ones.
- [ ] Color is never the sole indicator of status or error.
- [ ] `prefers-reduced-motion: reduce` respected on all animations and transitions.

## Engineering & Performance
- [ ] Existing repository conventions preserved; zero unnecessary dependencies added.
- [ ] Images optimized with explicit dimensions/aspect ratios to prevent CLS.
- [ ] Zero console errors or broken routes/links.
- [ ] Page titles, metadata, and social tags configured for public sites.
- [ ] No secrets or private credentials exposed in client bundles.
- [ ] Available build, lint, typecheck, and test commands executed and reported truthfully.

## Completion Report
- [ ] Summary of work built/changed and key design decisions.
- [ ] Pages and working interactions listed.
- [ ] Checks actually executed vs unverified items clearly separated.
- [ ] Missing real assets, copy, integrations, or known limitations documented.
