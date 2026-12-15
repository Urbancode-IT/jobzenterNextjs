import { NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import { listLeads } from "@/server/services/leadService.js";

/**
 * GET /api/admin/leads
 * Protected. Query: q, status, course, source, from, to, page, limit, zen_sync_status
 */
export async function GET(request) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const params = Object.fromEntries(searchParams.entries());
    const result = await listLeads(params);
    return NextResponse.json(result);
  } catch (err) {
    const message = String(err.message || "Failed to list leads");
    const status = /not configured|does not exist/i.test(message) ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
