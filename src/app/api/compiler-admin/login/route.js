import { NextResponse } from "next/server";
import {
  createAdminToken,
  verifyAdminCredentials,
} from "@/server/security/adminToken.js";

/**
 * POST /api/compiler-admin/login
 * Body: { id, password }
 * Returns: { token } on success. Credentials are verified server-side only.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const id = body?.id;
  const password = body?.password;
  const result = await verifyAdminCredentials(id, password);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  try {
    const token = createAdminToken(result.adminId, "compiler-admin");
    return NextResponse.json({
      success: true,
      token,
      role: "compiler-admin",
      expiresInHours: 8,
    });
  } catch {
    return NextResponse.json(
      { error: "Admin authentication is not configured on the server." },
      { status: 503 }
    );
  }
}
