# Lead Management API

PostgreSQL is the central lead store. Zen CRM is a dual-write destination. EmailJS/SMTP notifications remain in place where already used.

## Public endpoints

### `POST /api/leads`

Create a lead in PostgreSQL, then sync to Zen.

**Rate limit:** 12 req/min/IP

**Body**

```json
{
  "studentName": "Ada Lovelace",
  "email": "ada@example.com",
  "phone": "9876543210",
  "course": "MERN Stack",
  "courseId": "optional-zen-course-id",
  "message": "Interested in weekend batch",
  "mode": "offline",
  "pincode": "600001",
  "leadSource": "website",
  "pageUrl": "https://jobzenter.in/courses/mern-stack-development",
  "sectionName": "course-enquiry",
  "formName": "enquiry-form",
  "buttonName": "Submit Enquiry",
  "campaign": "utm_campaign_value",
  "idempotencyKey": "client-generated-uuid"
}
```

**Response `201` / `200` (duplicate)**

```json
{
  "success": true,
  "created": true,
  "duplicate": false,
  "lead": { "id": 1, "zen_sync_status": "synced", "zen_lead_id": "..." },
  "zen_sync_status": "synced",
  "zen_lead_id": "..."
}
```

If Zen fails, the lead is still stored with `zen_sync_status: "failed"` and `zen_error` populated.

### `POST /api/lead-events`

Track WhatsApp / Call CTA clicks (not leads).

```json
{
  "eventType": "whatsapp_click",
  "pageUrl": "https://jobzenter.in/",
  "sectionName": "floating-quick-contact",
  "buttonName": "WhatsApp Float",
  "leadSource": "whatsapp"
}
```

`eventType`: `whatsapp_click` | `call_click`

### Existing dual-write routes

| Route | Behavior |
|-------|----------|
| `POST /api/external-enrollment` | Postgres `leads` + Zen |
| `POST /api/brochure` | Postgres `leads` + Zen + SMTP brochure email |
| `POST /api/enquiries` | Legacy `enquiries` + Postgres `leads` + Zen (when phone present) |
| `POST /api/contact` | `contact_messages` + Postgres `leads` + Zen + SMTP |

## Admin auth

### `POST /api/admin/login`

```json
{ "id": "COMPILER_ADMIN_ID", "password": "COMPILER_ADMIN_PASSWORD" }
```

Returns `{ token, role: "lead-admin", expiresInHours: 8 }`.

Send on protected routes:

```http
Authorization: Bearer <token>
```

Or:

```http
x-admin-key: <ADMIN_API_SECRET>
```

Optional hashed password: set `COMPILER_ADMIN_PASSWORD_HASH` to a `scrypt$...` hash (plaintext `COMPILER_ADMIN_PASSWORD` still supported).

## Protected admin endpoints

All require admin auth. Student PII is never exposed on public APIs.

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/admin/leads` | List/filter/paginate leads |
| GET | `/api/admin/leads/:id` | Lead detail |
| PATCH | `/api/admin/leads/:id` | Update status / `retryZen: true` |
| GET | `/api/admin/lead-stats` | Dashboard counters + CTA event stats |
| GET | `/api/admin/lead-sources` | Aggregations by page/section/course/form/button/campaign/source |
| GET | `/api/admin/export?format=csv\|xlsx` | Export filtered leads |
| GET | `/api/admin/migrate-leads?key=MIGRATE_SECRET` | Apply `003_leads.sql` |

### List query params

`q`, `status`, `course`, `source`, `from`, `to`, `zen_sync_status`, `page`, `limit`

### Lead statuses

`pending` · `contacted` · `qualified` · `converted` · `closed` · `spam`

### Zen sync statuses

`pending` · `synced` · `failed` · `skipped` · `duplicate`

## Idempotency

- Prefer a client `idempotencyKey` (UUID) per submit attempt.
- Server falls back to a same-day fingerprint of email + phone + form + course + button.
- Unique index on `idempotency_key` prevents duplicate rows on retries.
