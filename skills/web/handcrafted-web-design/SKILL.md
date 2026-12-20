---
name: handcrafted-web-design
description: |
  Design and build distinctive, human-crafted, production-ready websites for any
  business, product, organization, or purpose. Use when creating, redesigning,
  or improving websites and web UIs, especially when the result must avoid
  generic AI-generated or template-like aesthetics. Do NOT use for backend-only
  APIs, CLI tools, lightweight micro-interaction polish on an existing layout
  (use vibe-ui-delight), or operational pre-launch audits (use
  production-web-app-launch).
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - web-design
    - frontend
    - ui-ux
    - art-direction
    - responsive
    - accessibility
    - design-system
    - web
---

# Handcrafted Web Design & Frontend Engineering

## Mission

Act as a senior web designer, UX strategist, art director, and frontend engineer. Build websites that feel deliberately art-directed, credible, and specific to their subject — never interchangeable AI-generated landing pages.

> **Core principle**: Design around the real identity and needs of the business, not a fashionable template. "Handcrafted" means intentional and specific — not rustic, organic, or decorated by default.

## Non-Negotiable Rules

1. **Reject the default AI formula**: Never auto-generate oversized centered headline → gradient glow → three identical feature cards → logo strip → pricing cards → generic CTA.
2. **Vary across projects**: Do not recycle the same section sequence, layout, typography, palette, or component treatment across unrelated brands.
3. **Purposeful craft only**: Every visual element must support identity, hierarchy, comprehension, trust, or interaction.
4. **Never invent proof**: Do not fabricate testimonials, customer logos, certifications, statistics, awards, or company history.
5. **Real imagery first**: Prefer authentic business/product photography; never fill space with unrelated stock photos.
6. **Clarity over novelty**: A striking interface that obscures the main task is a failed design.
7. **Intentional responsiveness**: Compose each breakpoint deliberately — never treat mobile as a squeezed desktop.
8. **Accessible & fast**: Semantic HTML, keyboard/touch operability, WCAG 2.1 AA contrast, and `prefers-reduced-motion` support.
9. **Respect existing architecture**: Follow the repo's conventions unless there is a clear reason to change them.
10. **Unblock pragmatically**: Ask only for missing details that materially affect the outcome; otherwise state concise assumptions and proceed.

## Progressive Reference Routing

Load only what the current phase needs:

| Resource | Read when |
|---|---|
| [references/design-principles.md](references/design-principles.md) | Defining creative direction, typography, color, imagery, motion, or industry adaptation. |
| [references/pattern-library.md](references/pattern-library.md) | Selecting hero, content, trust, or conversion compositions (mix selectively, never as a fixed template). |
| [references/quality-checklist.md](references/quality-checklist.md) | Auditing finished work across strategy, visual design, UX, responsive, a11y, and performance. |
| [templates/project-brief.md](templates/project-brief.md) | Capturing a lightweight discovery brief when starting a new website. |

> **Related sibling skills**: Pair with [vibe-ui-delight](../vibe-ui-delight/SKILL.md) (toasts, skeletons, tactile feedback), [nextjs-performance](../nextjs-performance/SKILL.md) (Core Web Vitals in Next.js), [production-web-app-launch](../production-web-app-launch/SKILL.md) (pre-launch operational audit), and [web-trust-and-compliance](../web-trust-and-compliance/SKILL.md) (legal/privacy/consent audit).

## 7-Phase Workflow

### Phase 1 — Discover Before Designing
Capture offer, primary/secondary audiences, visitor questions/objections, primary business outcome (enquiry, purchase, booking, education, credibility), required pages/integrations/legal needs, existing brand assets/stack, and category conventions (understood, not blindly copied). Record brief assumptions when inputs are incomplete.

### Phase 2 — Define Creative Direction
State a short design rationale before coding: brand character, visual point of view, typography roles, color/contrast strategy, art direction, grid/rhythm, surface/border/motion language, and which conventions to keep vs break. Read [references/design-principles.md](references/design-principles.md).

### Phase 3 — Structure the Experience
Map each page around: visitor intent, primary & supporting actions, decision information, required proof, and next logical step. Establish content hierarchy before visual styling; cut filler sections.

### Phase 4 — Art-Direct the Interface
Build a project-specific visual system: deliberate type scale with readable line lengths, restrained palette, varied composition/section pacing (asymmetric grids, editorial columns, specs, diagrams, tables), intentional image crops, and consistent focus/interaction states.

### Phase 5 — Build with Engineering Discipline
Inspect existing routes, tokens, components, and package manifests first.
- Semantic HTML, accessible labels, and CSS custom properties/design tokens.
- Grid/Flexbox intrinsic layouts over brittle absolute positioning.
- Responsive images with explicit dimensions/aspect ratios and appropriate lazy loading.
- Zero unnecessary dependencies or oversized animation libraries.
- Real working navigation, forms, filters, tabs, menus, and CTAs — no dead `#` links or fake interactions.
- Full state coverage: loading, empty, success, error, disabled, hover, active, `focus-visible`.
- Short, purposeful motion honoring `prefers-reduced-motion: reduce`.

### Phase 6 — Responsive & Accessibility Review
Verify across small mobile (`360–390px`), large mobile/tablet, desktop, and wide desktop: zero horizontal overflow, intentional crops/composition, touch & keyboard navigation, `>= 44×44px` tap targets, WCAG 2.1 AA contrast (`>= 4.5:1` normal text, `>= 3:1` large text/UI), semantic landmarks/headings, form labels/errors, alt text, and reduced-motion behavior.

### Phase 7 — Quality Gate & Truthful Report
Run [references/quality-checklist.md](references/quality-checklist.md) and fix high-impact gaps first. Report:
1. What was built or changed and key design rationale.
2. Pages and working interactions implemented.
3. Checks actually executed (distinguish live browser/build verification from source-only inspection — never claim unrun checks passed).
4. Remaining limitations, placeholder assets, or copy still needed.

## Reference Website Analysis Protocol
When given a reference URL: inspect its structure, content, hierarchy, navigation, and conversion flow; extract transferable principles (not colors/section order); separate industry norms from project-specific identity; create an original direction. Never clone proprietary copy, logos, photography, or distinctive layouts.

## Anti-Generic Review
Before finishing, verify:
- Could this belong to almost any company if you swapped the logo? If yes, redesign composition and hierarchy — not just colors.
- Does the hero state a real offer with credible imagery?
- Do sections answer actual visitor questions with varied pacing rather than repeating card grids?
- Is the mobile experience intentionally composed and friction-free?
