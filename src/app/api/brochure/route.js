import { NextResponse } from "next/server";
import { sendBrochureEmails, isEmailConfigured } from "@/server/services/emailService.js";
import { captureLead, zenCardAccepted } from "@/server/services/leadService.js";
import { getWebsiteCourseAlias } from "@/lib/externalCourseAliases.js";
import { enforceRateLimit } from "@/server/security/rateLimit.js";

export const maxDuration = 30;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/brochure
 * Accepts: { name, email, phone, course, mode, pincode?, message?, course_id? }
 * Dual-write Postgres + Zen, then optional SMTP curriculum email.
 */
export async function POST(request) {
  const limited = enforceRateLimit(request, {
    name: "brochure",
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

  const { name, email, phone, course, mode, pincode, message, course_id } = body;

  const errors = [];
  if (!name?.trim()) errors.push("Name is required.");
  if (!email?.trim()) errors.push("Email is required.");
  else if (!EMAIL_REGEX.test(email.trim())) errors.push("Invalid email format.");
  if (!phone?.trim()) errors.push("Phone number is required.");
  else if (!/^\d{10}$/.test(phone.trim())) errors.push("Phone must be 10 digits.");
  if (!course?.trim()) errors.push("Course name is required.");
  if (!mode?.trim()) errors.push("Please select a mode.");

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join(" "), errors }, { status: 400 });
  }

  const courseName = course.trim();
  const alias = getWebsiteCourseAlias(courseName);
  const resolvedCourseId = (course_id && String(course_id).trim()) || alias?.id || "";
  const resolvedCourseName = alias?.name || courseName;

  const record = {
    name: name.trim(),
    first_name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    course: courseName,
    mode: mode.trim(),
    pincode: pincode?.trim() || "",
    message: message?.trim() || `Brochure request for: ${courseName}`,
  };

  let capture;
  try {
    capture = await captureLead(
      {
        studentName: record.name,
        email: record.email,
        phone: record.phone,
        course: resolvedCourseName,
        courseId: resolvedCourseId || undefined,
        mode: record.mode,
        pincode: record.pincode,
        message: record.message,
        leadSource: "Website",
        lead_source: "Website",
        source: "Website",
        pageUrl: body.pageUrl,
        sectionName: body.sectionName || "brochure-modal",
        formName: body.formName || "brochure-form",
        buttonName: body.buttonName || "Get Brochure",
        campaign: body.campaign,
        idempotencyKey: body.idempotencyKey,
      },
      // Brochure flow sends its own curriculum email.
      { syncZen: true, sendConfirmation: false }
    );
  } catch (err) {
    const status = err.status || 500;
    console.error("[POST /api/brochure] Postgres lead failed:", err.message);
    return NextResponse.json(
      { error: err.message || "Failed to save brochure request.", zen: false },
      { status }
    );
  }

  const zenLeadId = capture.lead?.zen_lead_id ?? null;
  const zenSync = capture.lead?.zen_sync_status;
  const zenOk = zenCardAccepted(capture.lead);
  if (!zenOk) {
    return NextResponse.json(
      {
        success: false,
        error: capture.lead?.zen_error || "Failed to send enquiry to Zen",
        zen: false,
        zen_sync_status: zenSync,
        lead_id: zenLeadId,
        pg_lead_id: capture.lead?.id ?? null,
      },
      { status: 502 }
    );
  }

  const emailConfigured = isEmailConfigured();

  if (!emailConfigured) {
    console.warn("[POST /api/brochure] SMTP not configured — lead saved, email skipped.");
    return NextResponse.json(
      {
        success: true,
        message: capture.duplicate
          ? `We already have your enquiry. Curriculum email is temporarily unavailable — our team will follow up at ${record.email}.`
          : `Your request was saved. Curriculum email is temporarily unavailable — our team will follow up at ${record.email}.`,
        zen: zenOk,
        zen_already_exists: zenSync === "duplicate",
        zen_sync_status: zenSync,
        lead_id: zenLeadId,
        pg_lead_id: capture.lead?.id ?? null,
        email_sent: false,
        hint: "Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD in .env.local to send PDFs.",
      },
      { status: 200 }
    );
  }

  try {
    await sendBrochureEmails(record);
    return NextResponse.json(
      {
        success: true,
        message: `Your ${record.course} curriculum has been sent to ${record.email}!`,
        zen: zenOk,
        zen_already_exists: zenSync === "duplicate",
        zen_sync_status: zenSync,
        lead_id: zenLeadId,
        pg_lead_id: capture.lead?.id ?? null,
        email_sent: true,
      },
      { status: 200 }
    );
  } catch (err) {
    const msg = err?.message || "Failed to send brochure email.";
    console.error("[POST /api/brochure] Email error:", msg);
    return NextResponse.json(
      {
        success: true,
        message: `Your request was saved. Email could not be sent: ${msg}`,
        zen: zenOk,
        zen_already_exists: zenSync === "duplicate",
        zen_sync_status: zenSync,
        lead_id: zenLeadId,
        pg_lead_id: capture.lead?.id ?? null,
        email_sent: false,
        email_error: msg,
      },
      { status: 200 }
    );
  }
}
