import { NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import { getLeadSources } from "@/server/services/leadService.js";

/**
 * GET /api/admin/lead-sources
 */
export async function GET(request) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const sources = await getLeadSources();
    return NextResponse.json({ sources });
  } catch (err) {
    const message = String(err.message || "Failed to load lead sources");
    const status = /not configured|does not exist/i.test(message) ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
