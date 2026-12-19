# Privacy, Consent & Ethical UX

Reference for `web-trust-and-compliance`. Read when auditing forms, tracking SDKs, cookie banners, checkout/billing flows, pricing, testimonials, or marketing claims.

## 1. Cookie & Form Consent Controls
- **No pre-checked checkboxes**: Marketing opt-ins and newsletters require explicit opt-in (GDPR).
- **Prior consent**: Analytics and advertising scripts must not execute until the user accepts.
- **Equal choice**: `Reject All` / `Decline` must have equal visual prominence and simplicity as `Accept All`.
- **Consent logging**: Record consent state with timestamp and preference category.

## 2. Third-Party SDKs, External Tools & Analytics Audit
- Inventory all `<script>` tags, CDN imports, tag managers, and tracking pixels (Meta, GTM, TikTok, Hotjar, Mixpanel, Sentry, Clarity).
- Confirm every external processor is disclosed in the Privacy Policy.
- Verify analytics events and URL query params never leak PII (plaintext emails, names, phone numbers, passwords).
- Enforce a Content Security Policy (`CSP`) header restricting unauthorized third-party script injection.

## 3. Data Minimization
- Eliminate unnecessary form fields (e.g., phone, physical address, or DOB for a simple newsletter/free account).
- Never collect sensitive personal data (health, religion, biometric, government IDs) unless strictly mandated and safeguarded.
- Use PCI-DSS compliant iframe/tokenization (e.g., Stripe Elements, PayPal SDK) for payment cards — never send raw card numbers to application servers.

## 4. Anti-Dark Patterns
Remove deceptive or coercive UX:
- **Click-to-Cancel Asymmetry**: Canceling a subscription or deleting an account must be as fast and easy as signing up (no forced phone calls or cancellation mazes).
- **Confirm-shaming**: Replace manipulative decline copy ("No thanks, I prefer paying full price") with neutral text ("No thanks").
- **Sneak into Basket**: Never auto-add warranties, subscriptions, or companion items without active selection.
- **Forced Continuity**: Free trials must not convert silently without prior notice and easy cancellation before billing.
- **Fake Urgency / Scarcity**: Remove fabricated countdown timers, fake stock counters, or fake live-purchase toasts.

## 5. Transparent Pricing & Support
- Display all mandatory fees (service, booking, processing, mandatory taxes) upfront on product/pricing pages — never spring them at the final checkout step (no drip pricing).
- State subscription billing frequency explicitly (e.g., `$120/year billed annually`, not giant `$10/mo` with fine-print annual billing).
- Make renewal terms, trial conversion dates, and post-promo price increases prominent.
- Link support channels, SLAs, and troubleshooting docs alongside pricing plans and purchase confirmations.

## 6. Authentic Social Proof
- Remove hardcoded generic testimonials with fake avatars, stock models, or placeholder names (`John D., CEO`).
- Disclose material connections or incentivized reviews (FTC Endorsement Guides).
- Do not suppress negative reviews or cherry-pick ratings misleadingly.

## 7. Substantiated Claims
- Audit superlative/objective claims (`#1 Rated`, `100% Unhackable`, `Guaranteed 10x ROI`, `Doctor Recommended`, `Fastest Platform`).
- Require verifiable citations, benchmarks, third-party certifications, or clear qualification.
