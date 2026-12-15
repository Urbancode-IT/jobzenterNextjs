import { NextResponse } from "next/server";
import {
  createAdminToken,
  verifyAdminCredentials,
} from "@/server/security/adminToken.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

/**
 * POST /api/admin/login
 * Lead Admin login (same env credentials as compiler admin).
 * Body: { id, password } — id optional when only password is used.
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "admin-login",
    limit: 8,
    windowMs: 60_000,
  });
  if (limited) return limited;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const id = body?.id || body?.username || process.env.COMPILER_ADMIN_ID || "";
  const password = body?.password;
  const result = await verifyAdminCredentials(id, password);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  try {
    const token = createAdminToken(result.adminId, "lead-admin");
    return NextResponse.json({
      success: true,
      token,
      role: "lead-admin",
      expiresInHours: 8,
    });
  } catch {
    return NextResponse.json(
      { error: "Admin authentication is not configured on the server." },
      { status: 503 }
    );
  }
}
