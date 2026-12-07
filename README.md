# Rawous

A Next.js App Router website for Rawous, with MongoDB-backed consumer registrations and business enquiries.

## Development

Use Node.js 20.19+ and npm. Copy `.env.example` to `.env`, fill in the services you need, then run:

```sh
npm ci
npm run dev
```

The development server uses http://localhost:3002. Database connections open only when a form accesses the database; builds do not require live services.

## Structure

- `src/app`: pages, layouts, and HTTP route handlers.
- `src/components`: reusable React components and product presentation.
- `src/modules/<feature>`: feature schemas, types, services, repositories, and tests. Services own business rules and accept repository/notification dependencies through their constructors.
- `src/infrastructure`: MongoDB connection pooling, Redis rate limiting, and SMTP delivery.
- `src/shared`: environment validation, application errors, and HTTP utilities.
- `src/lib`: UI utilities and product data.
- `scripts`: explicit maintenance commands and media preparation tools.
- `docs`: architecture, deployment notes, cleanup inventory, and historical reports.

Request flow: route → shared HTTP validation/rate limiting → feature schema → service → repository → MongoDB. Notifications depend on the email provider interface. Keep HTTP response details out of repositories and business services.

## Verification and deployment

```sh
npm run check
npm run build
npm start
```

GitHub Actions runs lint, TypeScript, regression tests, and a production build for main pushes and pull requests. See [deployment guidance](docs/deployment.md) before deploying and [the cleanup inventory](docs/cleanup.md) for removed and relocated files.
