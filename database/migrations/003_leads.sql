-- Centralized leads + click events (Jobzenter Lead Management)
-- Run after 001_initial.sql and 002_contact_messages.sql

CREATE TABLE IF NOT EXISTS leads (
  id                SERIAL PRIMARY KEY,
  student_name      VARCHAR(255) NOT NULL,
  email             VARCHAR(255) NOT NULL,
  phone             VARCHAR(50)  NOT NULL,
  course            VARCHAR(255),
  lead_source       VARCHAR(150),
  page_url          TEXT,
  section_name      VARCHAR(255),
  form_name         VARCHAR(255),
  button_name       VARCHAR(255),
  status            VARCHAR(50)  NOT NULL DEFAULT 'pending',
  message           TEXT,
  mode              VARCHAR(100),
  pincode           VARCHAR(20),
  course_id         VARCHAR(100),
  campaign          VARCHAR(255),
  idempotency_key   VARCHAR(128) NOT NULL,
  zen_lead_id       VARCHAR(100),
  zen_sync_status   VARCHAR(40)  NOT NULL DEFAULT 'pending',
  zen_error         TEXT,
  zen_attempts      INTEGER      NOT NULL DEFAULT 0,
  zen_last_attempt_at TIMESTAMPTZ,
  submitted_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT leads_status_check CHECK (
    status IN ('pending', 'contacted', 'qualified', 'converted', 'closed', 'spam')
  ),
  CONSTRAINT leads_zen_sync_status_check CHECK (
    zen_sync_status IN ('pending', 'synced', 'failed', 'skipped', 'duplicate')
  )
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_idempotency_key ON leads (idempotency_key);
CREATE INDEX IF NOT EXISTS idx_leads_submitted_at ON leads (submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads (email);
CREATE INDEX IF NOT EXISTS idx_leads_phone ON leads (phone);
CREATE INDEX IF NOT EXISTS idx_leads_course ON leads (course);
CREATE INDEX IF NOT EXISTS idx_leads_lead_source ON leads (lead_source);
CREATE INDEX IF NOT EXISTS idx_leads_zen_sync_status ON leads (zen_sync_status);
CREATE INDEX IF NOT EXISTS idx_leads_page_url ON leads (page_url);
CREATE INDEX IF NOT EXISTS idx_leads_section_name ON leads (section_name);
CREATE INDEX IF NOT EXISTS idx_leads_form_name ON leads (form_name);

COMMENT ON TABLE leads IS 'Central institute lead store; Zen CRM is a dual-write destination';

CREATE TABLE IF NOT EXISTS lead_events (
  id            SERIAL PRIMARY KEY,
  event_type    VARCHAR(50)  NOT NULL,
  page_url      TEXT,
  section_name  VARCHAR(255),
  button_name   VARCHAR(255),
  lead_source   VARCHAR(150),
  campaign      VARCHAR(255),
  metadata      JSONB,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT lead_events_type_check CHECK (
    event_type IN ('whatsapp_click', 'call_click')
  )
);

CREATE INDEX IF NOT EXISTS idx_lead_events_created_at ON lead_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lead_events_type ON lead_events (event_type);
CREATE INDEX IF NOT EXISTS idx_lead_events_page_url ON lead_events (page_url);

COMMENT ON TABLE lead_events IS 'WhatsApp/Call CTA clicks tracked as events (not incomplete leads)';

CREATE TABLE IF NOT EXISTS admin_users (
  id            SERIAL PRIMARY KEY,
  username      VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(50)  NOT NULL DEFAULT 'lead-admin',
  is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT admin_users_role_check CHECK (
    role IN ('lead-admin', 'compiler-admin', 'super-admin')
  )
);

CREATE INDEX IF NOT EXISTS idx_admin_users_username ON admin_users (username);

COMMENT ON TABLE admin_users IS 'Optional DB-backed admins; env COMPILER_ADMIN_* remains a fallback';
