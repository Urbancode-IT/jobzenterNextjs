import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { authorizeAdminRequest } from "@/server/security/adminToken.js";
import { exportLeads } from "@/server/services/leadService.js";

/**
 * GET /api/admin/export?format=csv|xlsx
 */
export async function GET(request) {
  const auth = authorizeAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const format = (searchParams.get("format") || "csv").toLowerCase();
    const params = Object.fromEntries(searchParams.entries());
    delete params.format;

    const rows = await exportLeads(params);
    const sheetRows = rows.map((r) => ({
      ID: r.id,
      "Student Name": r.student_name,
      Phone: r.phone,
      Email: r.email,
      Course: r.course,
      Source: r.lead_source,
      "Page URL": r.page_url,
      Section: r.section_name,
      Form: r.form_name,
      Button: r.button_name,
      Status: r.status,
      Message: r.message,
      Campaign: r.campaign,
      "Zen Lead ID": r.zen_lead_id,
      "Zen Sync": r.zen_sync_status,
      "Zen Error": r.zen_error,
      "Zen Attempts": r.zen_attempts,
      Submitted: r.submitted_at,
    }));

    const worksheet = XLSX.utils.json_to_sheet(sheetRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

    if (format === "xlsx" || format === "excel") {
      const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="jobzenter-leads.xlsx"`,
        },
      });
    }

    const csv = XLSX.utils.sheet_to_csv(worksheet);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="jobzenter-leads.csv"`,
      },
    });
  } catch (err) {
    const message = String(err.message || "Export failed");
    const status = /not configured|does not exist/i.test(message) ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
