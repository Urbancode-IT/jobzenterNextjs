/**
 * Auto-capture page / section / campaign context for lead submissions.
 */
export function getLeadPageMeta({
  sectionName,
  formName,
  buttonName,
  leadSource,
  campaign,
} = {}) {
  if (typeof window === "undefined") {
    return {
      pageUrl: null,
      sectionName: sectionName || null,
      formName: formName || null,
      buttonName: buttonName || null,
      leadSource: leadSource || "website",
      campaign: campaign || null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const utmCampaign =
    params.get("utm_campaign") ||
    params.get("campaign") ||
    campaign ||
    null;

  return {
    pageUrl: window.location.href,
    sectionName: sectionName || null,
    formName: formName || null,
    buttonName: buttonName || null,
    leadSource: leadSource || "website",
    campaign: utmCampaign,
  };
}

export function createIdempotencyKey() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
