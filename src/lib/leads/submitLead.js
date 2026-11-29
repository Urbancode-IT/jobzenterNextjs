"use client";

import { createIdempotencyKey, getLeadPageMeta } from "./leadMeta";

/**
 * Persist a lead via POST /api/leads (Postgres + Zen dual-write).
 * Safe to call alongside EmailJS / existing flows.
 */
export async function submitLeadToApi(payload, meta = {}) {
  const idempotencyKey = payload.idempotencyKey || createIdempotencyKey();
  const pageMeta = getLeadPageMeta(meta);

  const body = {
    studentName: payload.studentName || payload.name,
    email: payload.email,
    phone: payload.phone || payload.mobile_number || payload.mobile,
    course: payload.course,
    courseId: payload.courseId || payload.course_id,
    message: payload.message,
    mode: payload.mode,
    pincode: payload.pincode,
    idempotencyKey,
    ...pageMeta,
    leadSource: meta.leadSource || pageMeta.leadSource || payload.source || "website",
    formName: meta.formName || pageMeta.formName,
    sectionName: meta.sectionName || pageMeta.sectionName,
    buttonName: meta.buttonName || pageMeta.buttonName,
    campaign: meta.campaign || pageMeta.campaign,
  };

  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return {
      success: false,
      error: data?.error || "Failed to save lead",
      status: res.status,
      data,
    };
  }

  return {
    success: true,
    duplicate: Boolean(data.duplicate),
    lead: data.lead || data.data || null,
    data,
  };
}
