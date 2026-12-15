/**
 * Shared SEO / GEO brand constants for Jobzenter.
 * Use only verified public information from the website.
 */

export const SITE_URL = "https://jobzenter.in";
export const SITE_NAME = "Jobzenter";
export const SITE_LEGAL_NAME = "Jobzenter";

export const SITE_DESCRIPTION =
  "Jobzenter is an IT training and career development institute in Pallikaranai, Chennai offering practical courses, interview preparation, resume building, and placement assistance.";

export const SITE_EMAIL = "admin@jobzenter.in";
export const SITE_PHONE = "+91 90577 70577";
export const SITE_PHONE_E164 = "+919057770577";

/** Verified public address shown on Reach Us */
export const SITE_ADDRESS = {
  streetAddress: "9/29, 5th St, Kamakoti Nagar, Pallikaranai",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  postalCode: "600100",
  addressCountry: "IN",
};

/**
 * Verified social profiles used on the public site (no tracking query params).
 */
export const SITE_SAME_AS = [
  "https://www.instagram.com/jobzenter_official/",
  "https://www.facebook.com/p/Jobzenter-61565616456345/",
  "https://www.linkedin.com/company/jobzenter",
  "https://www.youtube.com/@jobzenter-k8b",
];

export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.webp`;

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
