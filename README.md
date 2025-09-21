# Handyman Ops (MVP)

Minimal Next.js + Tailwind + Prisma scaffold for a handyman operations app.

## Quick start

1) Install
```
pnpm i
```

2) Configure env
```
cp .env.example .env
# set DATABASE_URL to your Postgres. For local dev you can use docker-compose.
```

3) DB and seed
```
pnpm prisma:generate
pnpm prisma:migrate
pnpm seed
```

4) Run
```
pnpm dev
```

Open http://localhost:3000

## Endpoints
- `GET/POST /api/leads` — list and create leads
- `POST /api/webhooks/email-inbound` — minimal inbound email → Lead

## Notes
- Auth not wired yet. Add NextAuth next.
- Extend models for Jobs, Invoices, Tools.
