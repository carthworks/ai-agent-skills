---
name: web-trust-and-compliance
description: |
  Audit web applications and websites for legal compliance, consumer trust,
  privacy policies, terms of service / terms & conditions, cancellation/refund
  policies, about & contact pages, pricing & support information, cookie
  consent, licensing, accessibility, and anti-dark-pattern practices. Use when
  auditing or preparing a site for launch, legal compliance review, privacy
  check, trust verification, removing dark patterns, hidden fees, fake reviews,
  or verifying copyright and business details. Do NOT use for generic backend
  performance tuning or non-web tasks.
license: Apache-2.0
metadata:
  version: v1.1
  publisher: carthworks
  tags:
    - compliance
    - privacy
    - trust
    - legal
    - accessibility
    - web
---

# Web Trust & Compliance Audit

## Mission

Inspect websites and web applications (codebase, routes, forms, scripts, and assets) to uncover legal gaps, privacy leaks, deceptive UX (dark patterns), hidden fees, fake social proof, missing trust pages, unlicensed assets, and accessibility barriers.

> **Non-negotiable**: Never invent legal entity names, addresses, tax IDs, refund windows, pricing, or DPO contacts. Mark unknowns as `NEEDS HUMAN DECISION` / `TBD` for business or legal signoff.

## The 6 Trust & Compliance Pillars

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                           CORE TRUST ANCHORS & COMPLIANCE                               │
├───────────────────────────────┬───────────────────────────────┬─────────────────────────┤
│ 1. Essential Trust Pages      │ 2. Legal & Governance         │ 3. Privacy & Consent    │
│ • About (/about)              │ • Terms & Conditions (TOS)    │ • Privacy Policy        │
│ • Contact (/contact)          │ • Cancellation & Refund       │ • Cookie & Form Consent │
│ • Pricing & Support Info      │ • Business & Tax Disclosures  │ • Data Minimization     │
├───────────────────────────────┼───────────────────────────────┼─────────────────────────┤
│ 4. Consumer Protection & UX   │ 5. Intellectual Property      │ 6. Accessibility        │
│ • Anti-Dark Patterns / FTC    │ • Licenses & Copyright        │ • WCAG 2.1 AA Standards │
│ • Upfront Transparent Pricing │ • Font & Stock Asset Audits   │ • Alt Text & Contrast   │
│ • Authentic Social Proof      │ • Third-Party Trademarks      │ • Keyboard Navigation   │
└───────────────────────────────┴───────────────────────────────┴─────────────────────────┘
```

## Progressive Reference Routing

Load only the reference files relevant to the site being audited:

| Reference | Read when |
|---|---|
| [references/trust-pages-and-legal.md](references/trust-pages-and-legal.md) | Always on public sites. Checklists for About, Contact, Privacy Policy, T&C/TOS, Cancellation & Refund, Pricing/Support, Cookie Policy & Business Disclosures. |
| [references/privacy-consent-and-ethics.md](references/privacy-consent-and-ethics.md) | Auditing forms, analytics/tracking SDKs, cookie banners, checkout/billing flows, pricing copy, testimonials, or marketing claims. |
| [references/licensing-and-accessibility.md](references/licensing-and-accessibility.md) | Auditing fonts, images, icons, trademarks, npm/OSS dependency licenses, or WCAG 2.1 AA accessibility compliance. |

## 3-Phase Audit Workflow

### Phase 1 — Codebase & Asset Inventory
1. Scan routes, navigation menus, and global footers for `/about`, `/contact`, `/privacy`, `/terms`, `/refund` (or `/cancellation`), `/pricing`, and `/support` (or `/help`, `/faq`).
2. Inventory third-party scripts, tag managers, analytics SDKs, fonts, and asset folders (`/public`, `/assets`, `/images`, `/fonts`).
3. Inspect forms, newsletter signups, cookie banners, modals, and checkout/billing components.

### Phase 2 — Triage & Severity Classification

| Severity | Criteria |
|---|---|
| **BLOCKER** | Missing Privacy Policy or T&C on live data-collecting/transactional site; raw payment card handling (non-PCI); deceptive forced subscriptions; hidden checkout fees; unlicensed copyrighted assets. |
| **HIGH** | Missing Cancellation/Refund policy or About/Contact pages; pre-checked consent boxes; analytics firing before consent; fake reviews or unsubstantiated guarantees; inaccessible forms. |
| **MEDIUM** | Missing business registration/physical address; missing cookie category toggles; missing font license notes; confirm-shaming copy; WCAG contrast failures. |
| **LOW** | Minor copy clarity polish; missing `aria-hidden` on decorative icons. |

### Phase 3 — Remediation & Code Fixes
- Implement safe technical fixes (missing `alt`/`aria-label`/focus rings, removing pre-checked checkboxes, gating analytics behind consent, fixing contrast, removing dark-pattern copy).
- Confirm with the owner before writing legal wording, commercial/refund terms, pricing, or entity disclosures.

## Audit Report Format

```markdown
# Trust, Compliance & Legal Readiness Report

## Executive Summary
- **Compliance Status**: COMPLIANT / ACTION REQUIRED / NON-COMPLIANT
- **Risk Level**: LOW / MEDIUM / CRITICAL

## Findings Matrix
| # | Pillar | Finding | Severity | Status | Recommended Fix |
|---|--------|---------|----------|--------|-----------------|
| 1 | About & Contact | Missing contact email & origin | HIGH | OPEN | Add /contact & /about with verified details |

## Detailed Action Items
Group remaining `[ ]` / `[x]` items by pillar:
1. Essential Pages & Legal Policies
2. Privacy & Consent
3. Transparency & Consumer Ethics
4. Assets & Licensing
5. Accessibility

## Next Steps for Legal & Business Signoff
List items requiring legal counsel or business owner confirmation (e.g., refund window, entity registration, DPO contact).
```
