import crypto from "crypto";
import { query } from "@/lib/db";
import { submitZenLead } from "@/server/services/zenLeadService.js";
import { sendLeadAcknowledgement, sendLeadAdminNotification, isEmailConfigured } from "@/server/services/emailService.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_COURSE = "General Enquiry";
const LEAD_STATUSES = new Set([
  "pending",
  "contacted",
  "qualified",
  "converted",
  "closed",
  "spam",
]);

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizePhone(phone) {
  return clean(phone).replace(/[^\d+]/g, "");
}

function normalizeEmail(email) {
  return clean(email).toLowerCase();
}

/**
 * Stable fingerprint for same-day duplicate prevention when client omits idempotencyKey.
 */
export function buildIdempotencyKey({
  email,
  phone,
  formName,
  course,
  buttonName,
  dayKey,
}) {
  const day = dayKey || new Date().toISOString().slice(0, 10);
  const raw = [
    normalizeEmail(email),
    normalizePhone(phone),
    clean(formName).toLowerCase(),
    clean(course).toLowerCase(),
    clean(buttonName).toLowerCase(),
    day,
  ].join("|");
  return crypto.createHash("sha256").update(raw).digest("hex");
}

function mapDbError(err) {
  const message = String(err?.message || "Database error");
  if (/relation ["']?leads["']? does not exist/i.test(message)) {
    const e = new Error(
      "Leads table is missing. Run database/migrations/003_leads.sql (or /api/admin/migrate-leads)."
    );
    e.status = 503;
    e.hint = "Run migration 003_leads.sql";
    throw e;
  }
  if (/Database not configured/i.test(message)) {
    const e = new Error(message);
    e.status = 503;
    throw e;
  }
  throw err;
}

function validateLeadInput(body) {
  const studentName = clean(body.studentName || body.name || body.student_name);
  const email = normalizeEmail(body.email);
  const phone = normalizePhone(body.phone || body.mobile_number || body.mobile);
  const course = clean(body.course) || DEFAULT_COURSE;
  const errors = [];

  if (!studentName) errors.push("Student name is required.");
  if (!email) errors.push("Email is required.");
  else if (!EMAIL_REGEX.test(email)) errors.push("Invalid email format.");
  if (!phone) errors.push("Phone number is required.");

  if (errors.length) {
    const err = new Error(errors.join(" "));
    err.status = 400;
    err.errors = errors;
    throw err;
  }

  return {
    studentName,
    email,
    phone,
    course,
    leadSource: clean(body.leadSource || body.lead_source || body.source) || "Website",
    pageUrl: clean(body.pageUrl || body.page_url) || null,
    sectionName: clean(body.sectionName || body.section_name) || null,
    formName: clean(body.formName || body.form_name) || "unknown-form",
    buttonName: clean(body.buttonName || body.button_name) || null,
    message: clean(body.message) || null,
    mode: clean(body.mode) || null,
    pincode: clean(body.pincode) || null,
    courseId: clean(body.courseId || body.course_id) || null,
    campaign: clean(body.campaign) || null,
    status: LEAD_STATUSES.has(clean(body.status)) ? clean(body.status) : "pending",
    idempotencyKey:
      clean(body.idempotencyKey || body.idempotency_key) ||
      buildIdempotencyKey({
        email,
        phone,
        formName: clean(body.formName || body.form_name) || "unknown-form",
        course,
        buttonName: clean(body.buttonName || body.button_name),
      }),
  };
}

async function findByIdempotencyKey(key) {
  const { rows } = await query(
    `SELECT * FROM leads WHERE idempotency_key = $1 LIMIT 1`,
    [key]
  );
  return rows[0] || null;
}

async function insertLead(data) {
  const { rows } = await query(
    `INSERT INTO leads (
      student_name, email, phone, course, lead_source, page_url, section_name,
      form_name, button_name, status, message, mode, pincode, course_id,
      campaign, idempotency_key, zen_sync_status
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,'pending'
    )
    ON CONFLICT (idempotency_key) DO NOTHING
    RETURNING *`,
    [
      data.studentName,
      data.email,
      data.phone,
      data.course,
      data.leadSource,
      data.pageUrl,
      data.sectionName,
      data.formName,
      data.buttonName,
      data.status,
      data.message,
      data.mode,
      data.pincode,
      data.courseId,
      data.campaign,
      data.idempotencyKey,
    ]
  );
  return rows[0] || null;
}

async function updateZenResult(leadId, patch) {
  const { rows } = await query(
    `UPDATE leads SET
      zen_lead_id = COALESCE($2, zen_lead_id),
      zen_sync_status = $3,
      zen_error = $4,
      zen_attempts = zen_attempts + 1,
      zen_last_attempt_at = NOW(),
      updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [leadId, patch.zenLeadId ?? null, patch.zenSyncStatus, patch.zenError ?? null]
  );
  return rows[0];
}

/**
 * Push a stored lead to Zen CRM and update sync fields.
 */
export function zenCardAccepted(lead) {
  const status = lead?.zen_sync_status;
  return status === "synced" || status === "duplicate";
}

export async function syncLeadToZen(lead) {
  try {
    const result = await submitZenLead({
      name: lead.student_name,
      email: lead.email,
      phone: lead.phone,
      mobile_number: lead.phone,
      pincode: lead.pincode || undefined,
      course: lead.course || DEFAULT_COURSE,
      course_id: lead.course_id || undefined,
      mode: lead.mode || undefined,
      message: lead.message || undefined,
      source: "Website",
      leadSource: "Website",
      lead_source: "Website",
    });
    return await updateZenResult(lead.id, {
      zenLeadId: result.lead_id,
      zenSyncStatus: "synced",
      zenError: null,
    });
  } catch (err) {
    const msg = String(err.message || "Zen sync failed");
    if (/duplicate key|unique constraint|idx_leads_unique_name_mobile_course|already exists/i.test(msg)) {
      return await updateZenResult(lead.id, {
        zenLeadId: null,
        zenSyncStatus: "duplicate",
        zenError: msg,
      });
    }
    return await updateZenResult(lead.id, {
      zenLeadId: null,
      zenSyncStatus: "failed",
      zenError: msg,
    });
  }
}

async function syncLeadToZenWithRetry(lead) {
  let updated = await syncLeadToZen(lead);
  if (updated?.zen_sync_status === "failed") {
    updated = await syncLeadToZen(updated);
  }
  return updated;
}

// In-memory idempotency cache for fast deduplication (active even if DB is temporarily unreachable)
const inMemoryIdempotencyCache = new Map();
const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000; // 15 minutes

function getCachedLead(key) {
  if (!key) return null;
  const entry = inMemoryIdempotencyCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > IDEMPOTENCY_TTL_MS) {
    inMemoryIdempotencyCache.delete(key);
    return null;
  }
  return entry.lead;
}

function setCachedLead(key, lead) {
  if (!key || !lead) return;
  if (inMemoryIdempotencyCache.size > 2000) {
    const oldestKey = inMemoryIdempotencyCache.keys().next().value;
    inMemoryIdempotencyCache.delete(oldestKey);
  }
  inMemoryIdempotencyCache.set(key, { lead, timestamp: Date.now() });
}

/**
 * Capture a lead in PostgreSQL first, then dual-write to Zen.
 * If PostgreSQL is unavailable/unconfigured, still syncs to Zen CRM when syncZen is true.
 */
export async function captureLead(rawBody, { syncZen = true, sendConfirmation = true } = {}) {
  const result = await captureLeadCore(rawBody, { syncZen });

  // Instant acknowledgement to the user + Jobzenter admin inbox (new leads only).
  if (sendConfirmation && !result.duplicate && result.lead?.email) {
    const zenOk =
      !syncZen ||
      result.lead?.zen_sync_status === "synced" ||
      result.lead?.zen_sync_status === "duplicate";
    if (zenOk) {
      await sendLeadEmailsSafely(result.lead);
    }
  }
  return result;
}

const CONFIRMATION_TIMEOUT_MS = 20000;

/** Never lets an email problem break lead capture; bounded wait so serverless doesn't drop the send. */
async function sendLeadEmailsSafely(lead) {
  if (!isEmailConfigured()) {
    console.warn("[captureLead] SMTP not configured — enquiry emails skipped.");
    return;
  }
  let timer;
  try {
    await Promise.race([
      Promise.allSettled([
        sendLeadAcknowledgement(lead),
        sendLeadAdminNotification(lead),
      ]).then((results) => {
        const userResult = results[0];
        const adminResult = results[1];
        if (userResult.status === "fulfilled") {
          console.info("[captureLead] User confirmation email sent.");
        } else {
          console.error(
            "[captureLead] User confirmation email failed:",
            userResult.reason?.message || userResult.reason
          );
        }
        if (adminResult.status === "fulfilled") {
          console.info("[captureLead] Admin new-lead email sent.");
        } else {
          console.error(
            "[captureLead] Admin new-lead email failed:",
            adminResult.reason?.message || adminResult.reason
          );
        }
      }),
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error("enquiry emails timed out")),
          CONFIRMATION_TIMEOUT_MS
        );
      }),
    ]);
  } catch (err) {
    console.error(
      "[captureLead] Enquiry emails failed:",
      err?.code === "EAUTH" ? "SMTP login rejected (check SMTP_USER / app password)." : err?.message
    );
  } finally {
    clearTimeout(timer);
  }
}

async function captureLeadCore(rawBody, { syncZen = true } = {}) {
  const data = validateLeadInput(rawBody);

  const cached = getCachedLead(data.idempotencyKey);
  if (cached) {
    let lead = cached;
    if (
      syncZen &&
      lead.id &&
      (lead.zen_sync_status === "pending" || lead.zen_sync_status === "failed")
    ) {
      lead = await syncLeadToZenWithRetry(lead);
      setCachedLead(data.idempotencyKey, lead);
    }
    return { lead, duplicate: true, created: false, db_saved: Boolean(lead.id) };
  }

  let existing = null;
  let dbUnavailableError = null;
  try {
    existing = await findByIdempotencyKey(data.idempotencyKey);
  } catch (err) {
    dbUnavailableError = err;
  }

  if (existing) {
    let lead = existing;
    if (
      syncZen &&
      (existing.zen_sync_status === "pending" || existing.zen_sync_status === "failed")
    ) {
      lead = await syncLeadToZenWithRetry(existing);
    }
    setCachedLead(data.idempotencyKey, lead);
    return { lead, duplicate: true, created: false, db_saved: true };
  }

  let lead = null;
  if (!dbUnavailableError) {
    try {
      lead = await insertLead(data);
    } catch (err) {
      dbUnavailableError = err;
    }
  }

  if (dbUnavailableError) {
    if (!syncZen) {
      mapDbError(dbUnavailableError);
    }
    console.warn(
      "[captureLead] PostgreSQL unavailable, syncing directly to Zen CRM:",
      dbUnavailableError.message
    );
    const syntheticLead = {
      id: null,
      student_name: data.studentName,
      email: data.email,
      phone: data.phone,
      course: data.course,
      course_id: data.courseId,
      mode: data.mode,
      pincode: data.pincode,
      message: data.message,
      lead_source: data.leadSource,
      form_name: data.formName,
      zen_lead_id: null,
      zen_sync_status: "pending",
      zen_error: null,
    };
    const pushSynthetic = async () => {
      const result = await submitZenLead({
        name: syntheticLead.student_name,
        email: syntheticLead.email,
        phone: syntheticLead.phone,
        mobile_number: syntheticLead.phone,
        pincode: syntheticLead.pincode || undefined,
        course: syntheticLead.course || DEFAULT_COURSE,
        course_id: syntheticLead.course_id || undefined,
        mode: syntheticLead.mode || undefined,
        message: syntheticLead.message || undefined,
        source: "Website",
        leadSource: "Website",
        lead_source: "Website",
      });
      syntheticLead.zen_lead_id = result.lead_id;
      syntheticLead.zen_sync_status = "synced";
      syntheticLead.zen_error = null;
    };
    try {
      await pushSynthetic();
    } catch (zenErr) {
      try {
        await pushSynthetic();
      } catch (retryErr) {
        const msg = String(retryErr.message || zenErr.message || "Zen sync failed");
        if (/duplicate key|unique constraint|idx_leads_unique_name_mobile_course|already exists/i.test(msg)) {
          syntheticLead.zen_sync_status = "duplicate";
        } else {
          syntheticLead.zen_sync_status = "failed";
        }
        syntheticLead.zen_error = msg;
      }
    }
    setCachedLead(data.idempotencyKey, syntheticLead);
    return {
      lead: syntheticLead,
      duplicate: syntheticLead.zen_sync_status === "duplicate",
      created: false,
      db_saved: false,
      db_error: dbUnavailableError.message,
    };
  }

  // Race: another request inserted the same key
  if (!lead) {
    const raced = await findByIdempotencyKey(data.idempotencyKey);
    if (!raced) {
      const err = new Error("Failed to create lead");
      err.status = 500;
      throw err;
    }
    let updated = raced;
    if (
      syncZen &&
      (raced.zen_sync_status === "pending" || raced.zen_sync_status === "failed")
    ) {
      updated = await syncLeadToZenWithRetry(raced);
    }
    setCachedLead(data.idempotencyKey, updated);
    return { lead: updated, duplicate: true, created: false, db_saved: true };
  }

  if (syncZen) {
    lead = await syncLeadToZenWithRetry(lead);
  }

  setCachedLead(data.idempotencyKey, lead);
  return { lead, duplicate: false, created: true, db_saved: true };
}

export async function getLeadById(id) {
  const { rows } = await query(`SELECT * FROM leads WHERE id = $1`, [id]);
  return rows[0] || null;
}

export async function updateLead(id, patch) {
  const allowedStatus =
    patch.status !== undefined && LEAD_STATUSES.has(String(patch.status))
      ? String(patch.status)
      : null;
  const hasMessage = Object.prototype.hasOwnProperty.call(patch, "message");
  const hasCourse = Object.prototype.hasOwnProperty.call(patch, "course");
  const message = hasMessage ? clean(patch.message) || null : null;
  const course = hasCourse ? clean(patch.course) || null : null;

  if (!allowedStatus && !hasMessage && !hasCourse) {
    return getLeadById(id);
  }

  const { rows } = await query(
    `UPDATE leads SET
      status = COALESCE($2, status),
      message = CASE WHEN $3::boolean THEN $4 ELSE message END,
      course = CASE WHEN $5::boolean THEN $6 ELSE course END,
      updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [id, allowedStatus, hasMessage, message, hasCourse, course]
  );
  return rows[0] || null;
}

function buildLeadFilters(searchParams) {
  const where = [];
  const params = [];
  const add = (clause, value) => {
    params.push(value);
    where.push(clause.replace("?", `$${params.length}`));
  };

  const q = clean(searchParams.q || searchParams.search);
  if (q) {
    params.push(`%${q}%`);
    const i = params.length;
    where.push(
      `(student_name ILIKE $${i} OR email ILIKE $${i} OR phone ILIKE $${i} OR course ILIKE $${i} OR COALESCE(message,'') ILIKE $${i} OR COALESCE(section_name,'') ILIKE $${i} OR COALESCE(form_name,'') ILIKE $${i} OR COALESCE(button_name,'') ILIKE $${i} OR COALESCE(page_url,'') ILIKE $${i})`
    );
  }

  if (clean(searchParams.status)) add("status = ?", clean(searchParams.status));
  if (clean(searchParams.course)) add("course = ?", clean(searchParams.course));
  if (clean(searchParams.source || searchParams.lead_source)) {
    add("lead_source = ?", clean(searchParams.source || searchParams.lead_source));
  }
  if (clean(searchParams.zen_sync_status)) {
    add("zen_sync_status = ?", clean(searchParams.zen_sync_status));
  }
  if (clean(searchParams.from)) add("submitted_at >= ?::timestamptz", clean(searchParams.from));
  if (clean(searchParams.to)) add("submitted_at < (?::date + INTERVAL '1 day')", clean(searchParams.to));

  return {
    whereSql: where.length ? `WHERE ${where.join(" AND ")}` : "",
    params,
  };
}

export async function listLeads(searchParams = {}) {
  const page = Math.max(1, parseInt(searchParams.page || "1", 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.limit || "20", 10) || 20));
  const offset = (page - 1) * limit;
  const { whereSql, params } = buildLeadFilters(searchParams);

  const countRes = await query(`SELECT COUNT(*)::int AS total FROM leads ${whereSql}`, params);
  const total = countRes.rows[0]?.total || 0;

  const dataRes = await query(
    `SELECT * FROM leads ${whereSql}
     ORDER BY submitted_at DESC
     LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, limit, offset]
  );

  return {
    data: dataRes.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getLeadStats() {
  const { rows } = await query(
    `SELECT
      COUNT(*)::int AS total_leads,
      COUNT(*) FILTER (WHERE submitted_at >= date_trunc('day', NOW()))::int AS today_leads,
      COUNT(*) FILTER (WHERE submitted_at >= date_trunc('week', NOW()))::int AS week_leads,
      COUNT(*) FILTER (WHERE submitted_at >= date_trunc('month', NOW()))::int AS month_leads,
      COUNT(*) FILTER (WHERE status = 'pending')::int AS pending_leads,
      COUNT(*) FILTER (WHERE status = 'converted')::int AS converted_leads,
      COUNT(*) FILTER (WHERE zen_sync_status = 'failed')::int AS zen_failed,
      COUNT(*) FILTER (WHERE zen_sync_status = 'synced')::int AS zen_synced
     FROM leads`
  );
  return rows[0];
}

export async function getLeadSources() {
  const [byPage, bySection, byCourse, byForm, byButton, byCampaign, bySource, byFormButton] =
    await Promise.all([
      query(
        `SELECT COALESCE(page_url, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(section_name, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(course, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(form_name, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(button_name, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(campaign, 'none') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT COALESCE(lead_source, 'unknown') AS label, COUNT(*)::int AS count
         FROM leads GROUP BY 1 ORDER BY count DESC LIMIT 50`
      ),
      query(
        `SELECT
           COALESCE(NULLIF(section_name, ''), 'Not captured') AS section,
           COALESCE(NULLIF(form_name, ''), 'Not captured') AS form,
           COALESCE(NULLIF(button_name, ''), 'Not captured') AS button,
           COUNT(*)::int AS count
         FROM leads
         GROUP BY 1, 2, 3
         ORDER BY count DESC, 1, 2, 3
         LIMIT 200`
      ),
    ]);

  return {
    byPage: byPage.rows,
    bySection: bySection.rows,
    byCourse: byCourse.rows,
    byForm: byForm.rows,
    byButton: byButton.rows,
    byCampaign: byCampaign.rows,
    bySource: bySource.rows,
    byFormButton: byFormButton.rows,
  };
}

export async function exportLeads(searchParams = {}) {
  const { whereSql, params } = buildLeadFilters(searchParams);
  const { rows } = await query(
    `SELECT
      id, student_name, email, phone, course, lead_source, page_url, section_name,
      form_name, button_name, status, message, mode, campaign, zen_lead_id,
      zen_sync_status, zen_error, zen_attempts, submitted_at, created_at
     FROM leads ${whereSql}
     ORDER BY submitted_at DESC
     LIMIT 5000`,
    params
  );
  return rows;
}

export async function retryZenSync(id) {
  const lead = await getLeadById(id);
  if (!lead) return null;
  return syncLeadToZenWithRetry(lead);
}
