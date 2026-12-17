import { NextResponse } from "next/server";
import { captureLead, zenCardAccepted } from "@/server/services/leadService.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

export const maxDuration = 30;

/**
 * POST /api/external-enrollment
 * Dual-write: PostgreSQL leads (source of truth) + Zen CRM.
 * Success requires Zen to accept the card.
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "external-enrollment",
    limit: 8,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await request.json().catch(() => ({}));
    const result = await captureLead(
      {
        ...body,
        studentName: body.name,
        phone: body.mobile_number || body.phone,
        leadSource: "Website",
        source: "Website",
        lead_source: "Website",
        formName: body.formName || "enquiry-form",
        sectionName: body.sectionName || "enquiry-modal",
        buttonName: body.buttonName || "Submit Enquiry",
      },
      { syncZen: true }
    );

    const zenOk = zenCardAccepted(result.lead);
    if (!zenOk) {
      return NextResponse.json(
        {
          success: false,
          error: result.lead?.zen_error || "Failed to send enquiry to Zen",
          lead_id: result.lead?.zen_lead_id ?? null,
          pg_lead_id: result.lead?.id ?? null,
          duplicate: result.duplicate,
          zen_sync_status: result.lead?.zen_sync_status,
          zen: false,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        result.lead?.zen_sync_status === "duplicate"
          ? "We already have your enquiry. Our team will follow up soon."
          : "Lead submitted successfully",
      lead_id: result.lead?.zen_lead_id ?? null,
      pg_lead_id: result.lead?.id ?? null,
      duplicate: result.duplicate,
      zen_sync_status: result.lead?.zen_sync_status,
      zen: true,
    });
  } catch (err) {
    const status = err.status || 500;
    return NextResponse.json(
      {
        success: false,
        error: err.message || "Failed to submit enquiry",
      },
      { status }
    );
  }
}
