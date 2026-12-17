import { NextResponse } from "next/server";
import { captureLead, zenCardAccepted } from "@/server/services/leadService.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

export const maxDuration = 30;

/**
 * POST /api/leads
 * Public: save lead to PostgreSQL, then dual-write to Zen CRM.
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "leads",
    limit: 12,
    windowMs: 60_000,
  });
  if (limited) return limited;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    const result = await captureLead(body, { syncZen: true });
    if (!zenCardAccepted(result.lead)) {
      return NextResponse.json(
        {
          success: false,
          error: result.lead?.zen_error || "Failed to send enquiry to Zen",
          duplicate: result.duplicate,
          created: result.created,
          lead: result.lead,
          zen_sync_status: result.lead?.zen_sync_status,
          zen_lead_id: result.lead?.zen_lead_id ?? null,
        },
        { status: 502 }
      );
    }
    return NextResponse.json(
      {
        success: true,
        duplicate: result.duplicate,
        created: result.created,
        lead: result.lead,
        zen_sync_status: result.lead?.zen_sync_status,
        zen_lead_id: result.lead?.zen_lead_id ?? null,
      },
      { status: result.created ? 201 : 200 }
    );
  } catch (err) {
    const status = err.status || 500;
    const payload = { success: false, error: err.message || "Failed to save lead" };
    if (err.errors) payload.errors = err.errors;
    if (err.hint) payload.hint = err.hint;
    console.error("[POST /api/leads]", err.message);
    return NextResponse.json(payload, { status });
  }
}
