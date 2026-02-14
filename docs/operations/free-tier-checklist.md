# Free Tier Operations Checklist

## Platform limits to watch

- Vercel: function execution and bandwidth monthly limits.
- Neon: connection count and storage limits.
- Cloudinary: transformation and bandwidth quotas.
- Resend: monthly email send quota.
- Sentry: event ingestion quota.

## Guardrails

- Use server-rendered listing for low API chatter.
- Reuse Prisma client to minimize connection churn.
- Keep image variants limited to required breakpoints.
- Send transactional emails only for critical order events.
- Sample errors in non-critical flows before sending to Sentry.
