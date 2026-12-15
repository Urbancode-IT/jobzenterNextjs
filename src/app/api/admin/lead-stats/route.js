import { NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import { getLeadStats } from "@/server/services/leadService.js";
import { getLeadEventStats } from "@/server/services/leadEventService.js";

/**
 * GET /api/admin/lead-stats
 */
export async function GET(request) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const [stats, events] = await Promise.all([
      getLeadStats(),
      getLeadEventStats().catch(() => []),
    ]);
    return NextResponse.json({ stats, events });
  } catch (err) {
    const message = String(err.message || "Failed to load stats");
    const status = /not configured|does not exist/i.test(message) ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
