import { NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import {
  getLeadById,
  updateLead,
  retryZenSync,
} from "@/server/services/leadService.js";

/**
 * GET /api/admin/leads/:id
 */
export async function GET(request, { params }) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) {
    return NextResponse.json({ error: "Invalid lead id" }, { status: 400 });
  }

  try {
    const lead = await getLeadById(leadId);
    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ lead });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Failed to load lead" },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/admin/leads/:id
 * Body: { status?, message?, course?, retryZen? }
 */
export async function PATCH(request, { params }) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) {
    return NextResponse.json({ error: "Invalid lead id" }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    let lead = await updateLead(leadId, body || {});
    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    if (body?.retryZen === true) {
      lead = await retryZenSync(leadId);
    }

    return NextResponse.json({ success: true, lead });
  } catch (err) {
    const status = err.status || 500;
    return NextResponse.json(
      { error: err.message || "Failed to update lead" },
      { status }
    );
  }
}
