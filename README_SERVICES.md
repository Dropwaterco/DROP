# Service configuration

See [deployment guidance](docs/deployment.md) for required environment variables, database indexes, Redis behavior, and SMTP setup.

The application uses MongoDB, Redis, and optional SMTP notifications. It has no PostgreSQL/Prisma database, authentication sessions, or refresh token store.

Development commands:

```sh
npm ci
npm run dev
```

The server runs on port 3002. Manage local MongoDB and Redis services separately, or configure hosted instances in `.env`. Run `npm run check` and `npm run build` before deployment.
