"use client";

import { getLeadPageMeta } from "./leadMeta";

/**
 * Track WhatsApp / Call CTA clicks as events (not leads).
 */
export async function trackLeadEvent(eventType, meta = {}) {
  try {
    const pageMeta = getLeadPageMeta(meta);
    await fetch("/api/lead-events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType,
        ...pageMeta,
        buttonName: meta.buttonName || pageMeta.buttonName,
        sectionName: meta.sectionName || pageMeta.sectionName,
        leadSource: meta.leadSource || pageMeta.leadSource,
      }),
      keepalive: true,
    });
  } catch {
    // Non-blocking: never interrupt navigation to WhatsApp / tel:
  }
}
