import { NextResponse } from "next/server";
import { getClient } from "@/lib/db/pool.js";
import { readFile } from "fs/promises";
import path from "path";

/**
 * GET /api/admin/migrate-leads?key=MIGRATE_SECRET
 * Applies database/migrations/003_leads.sql (IF NOT EXISTS — safe to re-run).
 */
export async function GET(request) {
  const secret = process.env.MIGRATE_SECRET;
  const key = request.nextUrl.searchParams.get("key");

  if (!secret || key !== secret) {
    return NextResponse.json(
      { error: "Forbidden. Set MIGRATE_SECRET in env and pass ?key=value." },
      { status: 403 }
    );
  }

  let client;
  try {
    const sqlPath = path.join(process.cwd(), "database", "migrations", "003_leads.sql");
    const sql = await readFile(sqlPath, "utf8");
    client = await getClient();
    await client.query(sql);

    return NextResponse.json({
      ok: true,
      message: "leads, lead_events, and admin_users tables created or already exist.",
    });
  } catch (err) {
    console.error("[migrate-leads]", err.message);
    return NextResponse.json(
      { error: "Migration failed.", detail: err.message },
      { status: 500 }
    );
  } finally {
    if (client) client.release();
  }
}
