---
name: vibe-ui-delight
description: |
  Injects modern UI/UX polish, micro-interactions, responsive mobile patterns,
  toast notifications, loading skeletons, empty states, visual depth, and
  tactile feedback into rapid prototypes and vibe coded apps. Use when building
  or styling web prototypes, adding interactive feedback, fixing generic
  unstyled layouts, or when the user asks to polish the UI, make it look
  professional, or add animations. Do NOT use for backend-only APIs or
  non-visual CLI tools.
license: Apache-2.0
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - vibe-coding
    - ui-polish
    - micro-interactions
    - toasts
    - skeletons
    - responsive
    - dark-mode
    - frontend
    - ux
---

# Vibe UI Delight & Prototype Polish

## Mission

Elevate AI-generated web prototypes from brittle wireframes into responsive, tactile web experiences ready to demo — eliminating jarring layout jumps, native `alert()` dialogs, dead static buttons, blank empty screens, and mobile overflow leaks.

For complete drop-in React/Tailwind/CSS/TypeScript implementations, read [references/component-patterns.md](references/component-patterns.md).

## The 6 Pillars of Vibe UI Delight

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                VIBE UI DELIGHT ARCHITECTURE                            │
├──────────────────────────────┬──────────────────────────────┬──────────────────────────┤
│ 1. State & Feedback          │ 2. Empty & Error States      │ 3. Tactile Micro-Physics │
│ • Toast notifications        │ • Visual motif + subcopy     │ • Active press (scale-95)│
│ • Skeleton shimmers          │ • Contextual CTA button      │ • Hover lifts & glows    │
│ • Optimistic UI updates      │ • Actionable error recovery  │ • Reduced-motion support │
├──────────────────────────────┼──────────────────────────────┼──────────────────────────┤
│ 4. Mobile Ergonomics         │ 5. Visual Hierarchy & Depth  │ 6. Sensory Polish        │
│ • Sticky bottom action bars  │ • Layered surface elevation  │ • Optional Web Audio cues│
│ • Touch targets >= 44px      │ • Glassmorphism backdrops    │ • Subtle haptic pulses   │
│ • Safe area padding (pb-safe)│ • Dark/Light contrast harmony│ • Keyboard focus rings   │
└──────────────────────────────┴──────────────────────────────┴──────────────────────────┘
```

## Pillar Rules

### Pillar 1 — Feedback & State Transitions
- Replace every `window.alert()`, `confirm()`, and `prompt()` with non-blocking in-app toast notifications (`role="status"`, auto-dismiss, accessible close button).
- Use dimension-matched skeleton shimmers instead of centered spinners for content loads to preserve layout and minimize CLS.
- Apply optimistic UI updates with rollback toast on failure for low-risk mutations.

### Pillar 2 — Empty & Edge States
Never render an empty `<div>` when a list or search returns zero items. Always include:
1. An icon or visual motif.
2. A clear title explaining what is missing.
3. Concise, helpful secondary copy.
4. A primary CTA (e.g., "Create First Item" or "Clear Filters").

### Pillar 3 — Tactile Micro-Physics
Every interactive button and card must respond to hover, active, focus-visible, and disabled states. Respect `@media (prefers-reduced-motion: reduce)` (`motion-reduce:transition-none motion-reduce:animate-none`) on all animations and transforms.

Standard Tailwind interaction tokens:
- **Hover lift**: `transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg`
- **Active press**: `active:scale-[0.98] transition-transform duration-75 motion-reduce:transform-none`
- **Focus ring**: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950`
- **Disabled**: `disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed`

### Pillar 4 — Mobile Ergonomics & Responsive Shell
- Keep primary actions within thumb reach via a sticky bottom action bar on viewports `< 768px`.
- Enforce minimum `44×44px` tap targets, `pb-[env(safe-area-inset-bottom)]` safe-area padding, and zero horizontal overflow at `375px` width.

### Pillar 5 — Visual Hierarchy & Depth
- Establish 3 distinct surface tiers (canvas → card → elevated overlay/modal) using subtle border luminance (`border-neutral-800/80`) and translucent backdrop blur (`backdrop-blur-md`).
- Use clear typographic contrast (size, weight, muted secondary tones) instead of heavy box shadows.
- Verify dark and light theme text contrast meets WCAG 2.1 AA (`≥ 4.5:1` normal text, `≥ 3:1` large text and UI components).

### Pillar 6 — Sensory Audio & Haptic Polish (Optional)
- Only trigger subtle Web Audio cues or `navigator.vibrate(10)` haptics on intentional user actions (toggle, save, complete) — never autoplay on load.
- Guard with feature detection and silent autoplay fallback, and allow users to mute/disable audio cues.

## Vibe Polish Pre-Demo Checklist

- [ ] No native `window.alert()`, `confirm()`, or `prompt()` dialogs anywhere.
- [ ] Loading states use dimension-matched skeletons (`animate-shimmer`) — no layout jumps.
- [ ] Every list/grid handles `data.length === 0` with an illustrated empty state and CTA.
- [ ] Interactive controls have hover, active, `focus-visible`, and disabled states.
- [ ] Animations and shimmers respect `prefers-reduced-motion: reduce`.
- [ ] Layered surface depth and typography maintain WCAG AA contrast in active theme(s).
- [ ] Checked at `375px` mobile width: zero horizontal scroll, `>= 44px` tap targets, safe-area padding.
- [ ] Sensory audio/haptics are guarded, optional, and non-intrusive.
