---
name: auth-and-session-security
description: |
  Guides secure implementation and auditing of authentication, OAuth2/OIDC PKCE,
  sessions, JWT handling, cookie flags, CSRF defense, password hashing, MFA,
  RBAC/ABAC authorization, IDOR checks, and rate limiting. Use when building or
  reviewing login, signup, token refresh, session management, or protected API
  routes. Do NOT use for `.env` secret storage (use env-secret-safety) or LLM
  prompt guardrails.
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - security
    - auth
    - oauth2
    - jwt
    - sessions
    - rbac
    - web
---

# Authentication & Session Security

## Non-Negotiables

1. **Deny by default**: Every non-public endpoint requires explicit authentication AND resource-level authorization.
2. **Never roll custom crypto**: Use vetted libraries for password hashing (`argon2id` or `bcrypt`), JWT verification, and CSPRNG token generation (`crypto.randomBytes(32)`).
3. **Never trust client-supplied identity**: Derive `userId`, `role`, and `tenantId` exclusively from verified server session/token state — never from request body or query params.

## Session vs. JWT Decision Guide

| Approach | Use when | Key safeguards |
|---|---|---|
| **Opaque server session** (DB / Redis) | Standard web apps, SaaS dashboards (preferred default) | Instant revocation, small cookie, CSPRNG ID (`>= 128` bits entropy), rotate on login/privilege change |
| **Short-lived JWT + rotating refresh token** | Distributed APIs / microservices / mobile clients | Explicit algorithm allowlist (reject `none`), `exp <= 15m`, `iss`/`aud` validation, store refresh token hash server-side with reuse detection |

## Secure Cookie Attributes

Always set all applicable flags on session/auth cookies:

```http
Set-Cookie: session=<token>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400
```

- `HttpOnly`: Blocks `document.cookie` access (mitigates XSS token theft).
- `Secure`: HTTPS only.
- `SameSite=Lax` (or `Strict` for sensitive admin apps): Mitigates cross-site CSRF on top-level requests.
- Use `__Host-session` prefix in production (enforces `Secure`, `Path=/`, no `Domain`).

## OAuth2 / OIDC & CSRF Controls

- **Always use Authorization Code flow + PKCE (`S256`)** — never implicit flow or password grant.
- Validate cryptographic `state` and `nonce` parameters on callback (constant-time compare) to prevent login CSRF and replay.
- Allowlist exact redirect URIs (no wildcard suffix/substring matches).
- For cookie-authenticated state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`), enforce `SameSite` **plus** CSRF token or `Origin`/`Referer` header verification.

## Authorization & IDOR Prevention

Check ownership/tenant scope inside every query:

```ts
// ❌ Vulnerable to IDOR: any authenticated user can read another user's invoice
const invoice = await db.invoices.findUnique({ where: { id: invoiceId } });

// ✅ Scoped by authenticated user/tenant from verified session
const invoice = await db.invoices.findFirst({
  where: { id: invoiceId, tenantId: session.tenantId },
});
if (!invoice) return res.status(404).json({ error: 'Not found' });
```

## Password Hashing, MFA & Rate Limiting

- **Hashing**: Argon2id (preferred: `m=65536, t=3, p=1` baseline) or bcrypt (cost `>= 12`). Never MD5, SHA-1, or unsalted SHA-256.
- **Timing-safe comparisons**: Use `crypto.timingSafeEqual` for tokens, OTPs, and HMAC webhook signatures.
- **Rate limiting**: Apply sliding-window/token-bucket limits on `/login`, `/register`, `/forgot-password`, `/verify-otp`, and token refresh endpoints; return `429` with `Retry-After`.
- **Generic auth errors**: Return identical messages/status codes on invalid email vs wrong password to prevent account enumeration.

## Audit Checklist

- [ ] Passwords hashed with Argon2id or bcrypt (cost `>= 12`), never logged or returned in DTOs.
- [ ] Session IDs regenerated on login, logout, and privilege escalation.
- [ ] Auth cookies set `HttpOnly`, `Secure`, `SameSite=Lax|Strict` (prefer `__Host-`).
- [ ] JWT verification enforces explicit algorithm, `exp`, `iss`, and `aud`.
- [ ] OAuth2/OIDC uses PKCE (`S256`), validated `state`, and exact redirect URI allowlist.
- [ ] State-changing cookie-authenticated endpoints enforce CSRF protection.
- [ ] Every resource read/write scopes by verified `userId`/`tenantId` (no IDOR).
- [ ] Auth and recovery endpoints are rate-limited with uniform error responses.
