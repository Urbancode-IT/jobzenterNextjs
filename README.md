# Jobzenter

Next.js institute website with a centralized **Lead Management** system.

- Public site: course pages, enquiry/brochure modals, Reach Us, Study Abroad, Career Lab, compiler
- Lead Admin: [`/lead-admin`](http://localhost:3000/lead-admin) (password-protected)
- Architecture: **PostgreSQL = source of truth**, **Zen CRM = dual-write destination**, EmailJS/SMTP kept where already used

## Getting started

```bash
npm install
cp .env.local.example .env.local
# Fill DATABASE_URL (or DB_*), Zen key, admin credentials, EmailJS, SMTP
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Required environment variables

See `.env.local.example` for the full list. Minimum for leads:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` or `DB_*` | PostgreSQL |
| `EXTERNAL_COURSES_API_KEY` | Zen CRM dual-write |
| `EXTERNAL_ENROLLMENT_API_URL` | Zen enrollment endpoint (optional override) |
| `COMPILER_ADMIN_ID` / `COMPILER_ADMIN_PASSWORD` | `/lead-admin` + compiler admin login |
| `COMPILER_ADMIN_TOKEN_SECRET` | HMAC session tokens |
| `MIGRATE_SECRET` | One-time migration URLs (optional) |
| `NEXT_PUBLIC_EMAILJS_*` | Existing EmailJS forms |
| `SMTP_*` / `ADMIN_EMAIL` | Brochure + contact SMTP mail |

Optional: `COMPILER_ADMIN_PASSWORD_HASH` (scrypt) instead of plaintext password.

## Database setup

1. Create Postgres DB (local `Jobzenter` or Render `jobzenter_db`).
2. Run migrations in order:
   - `database/migrations/001_initial.sql`
   - `database/migrations/002_contact_messages.sql`
   - `database/migrations/003_leads.sql`
3. Or after deploy with `MIGRATE_SECRET` set:
   - `/api/admin/migrate-contact?key=...`
   - `/api/admin/migrate-leads?key=...`

Details: `database/README.md`.

## Lead Admin

1. Ensure admin env vars are set.
2. Open `/lead-admin` and sign in with `COMPILER_ADMIN_ID` + password.
3. View stats, filter leads, open details, retry failed Zen syncs, export CSV/Excel, inspect lead sources.

API docs: `docs/LEAD_ADMIN_API.md`.

## Scripts

```bash
npm run dev        # development
npm run build      # production build
npm run start      # production server
npm run lint
npm test           # Playwright (e2e + api)
npm run test:api
```

## Deploy notes (Vercel + Render Postgres)

1. Set `DATABASE_URL` to the Render Postgres URL reachable from Vercel (External/Pooler).
2. Set Zen + admin + EmailJS/SMTP env vars on the host (never commit secrets).
3. Run migrations (Shell or migrate endpoints).
4. Confirm `/api/health` shows `"db": "connected"`.
5. Open `/lead-admin` and submit a test enquiry from the site.
