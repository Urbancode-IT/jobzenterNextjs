import { query } from "@/lib/db";

const EVENT_TYPES = new Set(["whatsapp_click", "call_click"]);

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function createLeadEvent(body) {
  const eventType = clean(body.eventType || body.event_type);
  if (!EVENT_TYPES.has(eventType)) {
    const err = new Error("eventType must be whatsapp_click or call_click");
    err.status = 400;
    throw err;
  }

  const { rows } = await query(
    `INSERT INTO lead_events (
      event_type, page_url, section_name, button_name, lead_source, campaign, metadata
    ) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb)
    RETURNING *`,
    [
      eventType,
      clean(body.pageUrl || body.page_url) || null,
      clean(body.sectionName || body.section_name) || null,
      clean(body.buttonName || body.button_name) || null,
      clean(body.leadSource || body.lead_source) || "website",
      clean(body.campaign) || null,
      JSON.stringify(body.metadata && typeof body.metadata === "object" ? body.metadata : {}),
    ]
  );
  return rows[0];
}

export async function getLeadEventStats() {
  const { rows } = await query(
    `SELECT
      event_type,
      COUNT(*)::int AS count,
      COUNT(*) FILTER (WHERE created_at >= date_trunc('day', NOW()))::int AS today
     FROM lead_events
     GROUP BY event_type
     ORDER BY count DESC`
  );
  return rows;
}
