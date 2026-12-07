# Deployment

## Runtime configuration

Use Node.js 20.19+ and install reproducibly with `npm ci`. Set `MONGODB_URI` and `REDIS_URL` in the hosting provider's secret store. Set `MONGODB_DATABASE` to the database containing existing leads (default `Drop`, preserved for compatibility). Do not change database names merely to match branding.

Environment values are validated without logging credentials. Missing database credentials fail database operations, rather than preventing static builds. Invalid configured values fail immediately; no fallback silently switches databases or environments.

For notifications, configure `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` together. `SMTP_PORT` defaults to 587; port 465 enables implicit TLS. Set `SMTP_FROM` to a sender approved by your provider and `TEAM_EMAIL` to the partnerships recipient. Missing SMTP configuration is permitted for form storage, but production notification attempts fail visibly in server logs. There is no mock delivery in production.

## Database preparation

Before accepting production registrations, create the required indexes against the intended database:

```sh
npm run db:indexes
```

This command reads `.env`. On a platform supplying environment variables directly, use `node --import tsx scripts/ensure-database-indexes.ts` instead. It creates a unique waitlist email index and a recent-business-enquiry lookup index. It does not delete, merge, or modify lead records. Existing duplicate emails can prevent the unique index from being created; review those records deliberately before retrying. Existing repository writes normalize emails; historical non-normalized emails require a separate data review.

Do not skip the unique index: service-level duplicate checks alone cannot prevent concurrent waitlist registrations. Business enquiries use a recent-submission check, which reduces accidental duplicates but does not guarantee atomic deduplication under concurrent requests.

## Request protection

Production form requests require Redis. Missing or unavailable Redis returns HTTP 503; a rate limit violation returns HTTP 429. Local development/test without Redis uses a bounded in-memory store. Redis uses an atomic sliding window, server time, unique request members, and expiring keys.

Deploy behind an ingress that overwrites `x-forwarded-for` or `x-real-ip` with trustworthy client information. The app uses the first forwarded address as the rate limit identity. The built-in origin allowlist accepts the Rawous domains; add an explicitly approved hostname before enabling forms on another deployment domain. Malformed referers are rejected without throwing.

JSON form requests are limited to 16 KiB while reading the stream, even without Content-Length. Add platform-level request timeouts and body limits as well. Response security headers are defined centrally in `next.config.ts`.

## Email delivery limits

Form records are saved before notifications are attempted. The request awaits notification attempts so serverless execution cannot freeze detached promises. SMTP connections have bounded timeouts; business confirmation and team notification run in parallel. A delivery failure does not undo a saved registration or invite duplicate submissions. There is no durable retry queue; guaranteed delivery would require an outbox/worker and an explicit retry policy.

## Release checks

Run `npm run check`, `npm run build`, and the database index command before directing traffic to a new deployment. CI runs checks and the build without database credentials. `/api/v1/health` is a liveness endpoint; it does not claim MongoDB, Redis, or SMTP readiness. Validate a form submission and email delivery on a staging environment with real service credentials.
