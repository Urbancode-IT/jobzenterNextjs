import { NextResponse } from "next/server";
import { createLeadEvent } from "@/server/services/leadEventService.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

/**
 * POST /api/lead-events
 * Public: track WhatsApp / Call clicks (not leads).
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "lead-events",
    limit: 30,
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
    const event = await createLeadEvent(body);
    return NextResponse.json({ success: true, event }, { status: 201 });
  } catch (err) {
    const status = err.status || 500;
    const message = String(err.message || "Failed to track event");
    if (/relation ["']?lead_events["']? does not exist/i.test(message)) {
      return NextResponse.json(
        {
          error: "lead_events table missing. Run database/migrations/003_leads.sql",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: message }, { status });
  }
}
