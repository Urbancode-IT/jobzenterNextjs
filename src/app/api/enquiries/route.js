import { NextResponse } from "next/server";
import { listEnquiries, createEnquiry } from "@/server/services/enquiryService.js";
import { captureLead, zenCardAccepted } from "@/server/services/leadService.js";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

/**
 * GET /api/enquiries
 * List recent enquiries (optional: ?limit=50).
 * Admin only: Authorization Bearer <compiler-admin-token> or x-admin-key: ADMIN_API_SECRET
 */
export async function GET(request) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") ?? "50", 10);
    const data = await listEnquiries(limit);
    return NextResponse.json({ data });
  } catch (err) {
    const message = String(err?.message || "Internal server error");
    return NextResponse.json(
      { error: message },
      { status: mapEnquiryErrorStatus(message) }
    );
  }
}

/**
 * POST /api/enquiries
 * Create enquiry in legacy table + dual-write to centralized leads (+ Zen).
 * Body: { name, email, phone?, subject?, message?, source? }
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "enquiries",
    limit: 10,
    windowMs: 60_000,
  });
  if (limited) return limited;

  try {
    const body = await request.json();
    const { name, email, phone, subject, message, source } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "name and email are required" },
        { status: 400 }
      );
    }

    let row = null;
    try {
      row = await createEnquiry({
        name,
        email,
        phone: phone ?? null,
        subject: subject ?? null,
        message: message ?? null,
        source: source ?? null,
      });
    } catch (dbErr) {
      console.warn("[POST /api/enquiries] legacy enquiries insert skipped:", dbErr.message);
      row = {
        id: null,
        name,
        email,
        phone: phone ?? null,
        subject: subject ?? null,
        message: message ?? null,
        source: source ?? null,
      };
    }

    if (!phone) {
      return NextResponse.json(
        { error: "phone is required to send the enquiry to Zen" },
        { status: 400 }
      );
    }

    let lead = null;
    try {
      const capture = await captureLead(
        {
          studentName: name,
          email,
          phone,
          course: subject || "Compiler Enquiry",
          message: message || null,
          leadSource: "Website",
          source: "Website",
          lead_source: "Website",
          pageUrl: body.pageUrl,
          sectionName: body.sectionName || "compiler",
          formName: body.formName || "compiler-lead-capture",
          buttonName: body.buttonName || "Start Coding",
          campaign: body.campaign,
          idempotencyKey: body.idempotencyKey,
        },
        // Compiler sign-ups aren't course enquiries, so no enquiry-confirmation email.
        { syncZen: true, sendConfirmation: false }
      );
      lead = capture.lead;
    } catch (leadErr) {
      console.error("[POST /api/enquiries] lead capture:", leadErr.message);
      return NextResponse.json(
        { error: leadErr.message || "Failed to send enquiry to Zen" },
        { status: leadErr.status || 502 }
      );
    }

    if (!zenCardAccepted(lead)) {
      return NextResponse.json(
        {
          error: lead?.zen_error || "Failed to send enquiry to Zen",
          data: row,
          lead,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ data: row, lead }, { status: 201 });
  } catch (err) {
    const message = String(err?.message || "Internal server error");
    const status = mapEnquiryErrorStatus(message);
    const payload = { error: message };

    if (/relation ["']?enquiries["']? does not exist/i.test(message)) {
      payload.hint =
        "Run database/migrations/001_initial.sql so the enquiries table exists.";
    } else if (/Database not configured/i.test(message)) {
      payload.hint =
        "Set DATABASE_URL or DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME in the server environment.";
    }

    return NextResponse.json(payload, { status });
  }
}

function mapEnquiryErrorStatus(message) {
  if (/Database not configured/i.test(message)) return 503;
  if (/relation ["']?enquiries["']? does not exist/i.test(message)) return 503;
  if (/ECONNREFUSED|connection refused|timeout|ENOTFOUND/i.test(message)) return 503;
  return 500;
}
