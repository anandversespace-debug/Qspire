To tighten **email and password authentication** to production-grade security, you need to secure the entire authentication lifecycle—not just the login endpoint.

For your Next.js, Node.js, Express and MongoDB stack, I recommend the following security architecture.

## **1. Password security**

| Security measure            | Recommended implementation                              |
| --------------------------- | ------------------------------------------------------- |
| Hashing algorithm           | Argon2id                                                |
| Minimum password length     | 15 characters for password-only authentication          |
| Maximum password length     | At least 64 characters; preferably 128                  |
| Password salt               | Unique, cryptographically generated per password        |
| Password pepper             | Optional, stored separately in a secrets manager        |
| Breached password detection | Have I Been Pwned k-anonymity API                       |
| Password complexity         | Avoid mandatory symbols, numbers and uppercase rules    |
| Password expiration         | Only when compromise is suspected                       |
| Password storage            | Never store plaintext or reversible encrypted passwords |
| Password managers           | Allow autofill, copying and pasting                     |

Recommended starting Argon2id configuration:

```
import argon2 from "argon2";

const hashedPassword = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 1,
});
```

Benchmark these parameters on your production server to prevent resource exhaustion.

## **2. Email security**

- Mandatory email verification before granting full account access.
- Validate email format on both frontend and backend.
- Enforce email uniqueness using a database index.
- Normalize email addresses consistently without incorrectly removing dots or aliases.
- Prevent email enumeration.
- Detect disposable email addresses if required by business policy.
- Require reauthentication before changing an email address.
- Verify the new email address before applying changes.
- Notify the old email address when an email change occurs.
- Configure SPF, DKIM and DMARC for your sending domain.

## **3. Secure authentication flow**

## **4. Brute-force and automated attack protection**

Use Redis-backed distributed rate limiting instead of relying on in-memory counters.

| Action              | Suggested starting limit       |
| ------------------- | ------------------------------ |
| Login per account   | 5 failed attempts / 15 minutes |
| Login per IP        | 30 attempts / 15 minutes       |
| Registration        | 5 requests / hour / IP         |
| Forgot password     | 3 requests / hour / account    |
| Resend verification | 3 requests / hour              |
| OTP verification    | 5 attempts per challenge       |
| Refresh token       | 30 requests / minute / session |

Additional protections include progressive delays, temporary throttling, credential stuffing detection, Cloudflare Turnstile for suspicious requests, distributed attack detection and suspicious IP reputation checks.

Avoid permanent account lockouts because attackers could intentionally lock legitimate users out. These limits are suggested defaults and should be adjusted based on actual traffic.

## **5. JWT and session security**

If you are implementing JWT-based authentication:

| Configuration                 | Recommended value                     |
| ----------------------------- | ------------------------------------- |
| Access token lifetime         | 5–15 minutes                          |
| Refresh token lifetime        | 7 days                                |
| Remember me                   | Up to 30 days                         |
| Refresh token rotation        | Enabled                               |
| Refresh token reuse detection | Enabled                               |
| Refresh token storage         | Hashed in database                    |
| Browser token storage         | HttpOnly cookies                      |
| Session revocation            | Enabled                               |
| Signing algorithm             | Explicitly allowlisted EdDSA or RS256 |

Secure cookie configuration:

```
res.cookie("__Host-access_token", accessToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 15 * 60 * 1000,
});
```

Never store authentication tokens in `localStorage` or `sessionStorage`. Implement CSRF protection for cookie-based authentication, and validate JWT issuer, audience, signature and expiration.

For a conventional website or admin panel, opaque server-side sessions may be simpler and easier to revoke than JWTs.

## **6. Refresh token rotation**

If an already-consumed refresh token is reused, revoke the associated token family and require reauthentication. Handle legitimate concurrent refresh requests safely.

## **7. Forgot password security**

| Property                    | Requirement                            |
| --------------------------- | -------------------------------------- |
| Reset token                 | Cryptographically random 256-bit token |
| Token storage               | SHA-256 hash                           |
| Token expiration            | 10–15 minutes                          |
| Token usage                 | Single use                             |
| Previous reset tokens       | Invalidate                             |
| Existing sessions           | Revoke after password reset            |
| Email notification          | Mandatory after reset                  |
| Automatic login after reset | Disabled                               |

Generate reset tokens using:

```
import crypto from "node:crypto";

const token = crypto.randomBytes(32).toString("hex");

const tokenHash = crypto
  .createHash("sha256")
  .update(token)
  .digest("hex");
```

Only send the original token through email. Store its hash in MongoDB.

## **8. Multi-factor authentication (MFA)**

| Authentication method | Security level | Recommendation            |
| --------------------- | -------------- | ------------------------- |
| Email OTP             | Basic          | Additional verification   |
| SMS OTP               | Moderate       | Fallback only             |
| TOTP authenticator    | High           | Standard users            |
| WebAuthn / Passkeys   | Very high      | Preferred                 |
| Hardware security key | Very high      | Administrators            |
| Recovery codes        | Backup         | Required for MFA recovery |

Make MFA mandatory for administrators and privileged users. Prefer phishing-resistant WebAuthn authentication.

Require step-up authentication for sensitive operations such as changing passwords, changing emails, disabling MFA, deleting accounts, generating API keys and changing permissions.

## **9. Prevent account enumeration**

Do not expose whether a particular email address is registered.

**Incorrect response:**

```
{
  "error": "Email address does not exist"
}
```

**Correct response:**

```
{
  "error": "Invalid email or password"
}
```

For password recovery:

```
{
  "message": "If an account exists, a reset link will be sent."
}
```

Use consistent HTTP responses and approximately consistent processing times. Perform dummy password hash verification when an account does not exist.

## **10. Database security architecture**

Maintain separate MongoDB collections for authentication-related data.

| Collection            | Purpose                                  |
| --------------------- | ---------------------------------------- |
| `users`               | User profile and account status          |
| `auth_credentials`    | Password hashes and credential metadata  |
| `sessions`            | Active sessions and refresh token hashes |
| `email_verifications` | Email verification challenges            |
| `password_resets`     | Password recovery tokens                 |
| `mfa_credentials`     | MFA configuration                        |
| `recovery_codes`      | Hashed recovery codes                    |
| `login_attempts`      | Authentication attempt records           |
| `security_events`     | Security-related events                  |
| `audit_logs`          | Administrative and user activity         |

Use TTL indexes for temporary records, unique indexes for normalized emails and atomic operations for single-use tokens. Always check expiration explicitly because MongoDB TTL deletion is not immediate.

## **11. Authentication API endpoints**

| Method | Endpoint                        |
| ------ | ------------------------------- |
| POST   | `/api/auth/register`            |
| POST   | `/api/auth/login`               |
| POST   | `/api/auth/logout`              |
| POST   | `/api/auth/logout-all`          |
| POST   | `/api/auth/refresh`             |
| POST   | `/api/auth/verify-email`        |
| POST   | `/api/auth/resend-verification` |
| POST   | `/api/auth/forgot-password`     |
| POST   | `/api/auth/reset-password`      |
| POST   | `/api/auth/change-password`     |
| POST   | `/api/auth/change-email`        |
| POST   | `/api/auth/reauthenticate`      |
| POST   | `/api/auth/mfa/setup`           |
| POST   | `/api/auth/mfa/verify`          |
| POST   | `/api/auth/mfa/disable`         |
| GET    | `/api/auth/sessions`            |
| DELETE | `/api/auth/sessions/:id`        |
| GET    | `/api/auth/security-events`     |
| GET    | `/api/auth/me`                  |

## **12. Risk-based authentication**

Dynamically evaluate login requests based on security signals.

**Low risk**

Known device, normal activity, valid credentials

Allow standard authentication.

**Medium risk**

New device, unusual location or repeated failures

Require additional verification.

**High risk**

Detected credential stuffing, token reuse or confirmed compromise

Block suspicious requests or revoke compromised sessions.

IP addresses, VPN usage and location changes should be treated as risk signals, not definitive proof of an attack.

## **13. Security notifications**

Send security alerts through Resend for important account events, including new device login, password changes, password resets, email changes, MFA changes, suspicious login attempts, compromised sessions and account recovery.

Include the event timestamp, approximate location where appropriate, device information and a secure way to review account activity.

## **14. Backend and infrastructure hardening**

| Protection           | Implementation                                  |
| -------------------- | ----------------------------------------------- |
| Input validation     | Zod                                             |
| Security headers     | Helmet                                          |
| Rate limiting        | Redis                                           |
| Bot protection       | Cloudflare Turnstile                            |
| Transport encryption | HTTPS + HSTS                                    |
| CSRF protection      | CSRF token and origin validation                |
| XSS protection       | CSP and output encoding                         |
| NoSQL injection      | Strict schemas and validated query construction |
| CORS                 | Explicit origin allowlist                       |
| Secrets management   | AWS Secrets Manager or equivalent               |
| Logging              | Pino                                            |
| Error monitoring     | Sentry                                          |
| Dependency scanning  | Dependabot / npm audit                          |
| Authorization        | Server-side RBAC                                |
| Email delivery       | Resend                                          |

Never log passwords, OTPs, session cookies, authorization headers or raw authentication tokens.

## **15. Recommended architecture**

## **16. Production security implementation checklist**

## **0/28 completed**

0%

**Core authentication**

Argon2id password hashing

Mandatory email verification

Breached password detection

Server-side input validation

Account enumeration protection

**Attack prevention**

Distributed rate limiting

Brute-force protection

Credential stuffing protection

Bot detection

CSRF and XSS protection

NoSQL injection prevention

**Session management**

Secure HttpOnly cookies

Refresh token rotation

Token reuse detection

Session revocation

Device and session management

**Advanced security**

TOTP authentication

WebAuthn / Passkeys

MFA recovery codes

Risk-based authentication

Step-up authentication

Secure account recovery

**Monitoring and compliance**

Security email notifications

Authentication audit logs

Secret rotation

Dependency vulnerability scanning

Authentication penetration testing

OWASP ASVS security review

&#x20;Copy checklist

## **17. Security standards to follow**

Use these official standards as your implementation and testing references:

- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html?utm_source=chatgpt.com)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html?utm_source=chatgpt.com)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html?utm_source=chatgpt.com)
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/?utm_source=chatgpt.com)
- [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html?utm_source=chatgpt.com)

**My recommendation:** Target OWASP ASVS Level 2 for your production applications. Implement Argon2id, distributed rate limiting, secure session management, mandatory administrator MFA, refresh token reuse detection and comprehensive security audit logs.

This is a proposed security architecture, not an audit of your existing implementation. The exact limits, token lifetimes and infrastructure configurations should be validated against your application's requirements and production environment.