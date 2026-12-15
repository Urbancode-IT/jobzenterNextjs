import { NextResponse } from "next/server";

/** Keep in sync with src/lib/seo/chennaiUrls.js CATEGORY_SEO_SEGMENT */
const CATEGORY_SEO_SEGMENT = {
  "fullstack-development": "full-stack-development",
  "software-testing": "software-testing",
  "cloud-and-devops": "cloud-computing",
  "programming-languages": "programming-languages",
  "ui-ux-designing": "ui-ux-designing",
  "ai-and-data-science": "ai-and-data-science",
  "data-engineering": "data-engineering",
  database: "database-management",
  "cybersecurity-and-networking": "cybersecurity-and-networking",
  "digital-marketing": "digital-marketing",
  crm: "crm",
  automation: "automation",
  "spoken-languages": "spoken-languages",
  healthcare: "healthcare",
};

/**
 * Permanent 301 redirects:
 * 1. /it-training-institute-in-pallikaranai -> /pallikaranai
 * 2. Case variants like /Pallikaranai -> /pallikaranai
 * 3. Legacy /courses/{slug} -> Chennai SEO URLs
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Consolidate old Pallikaranai landing path -> /pallikaranai
  if (/^\/it-training-institute-in-pallikaranai\/?$/i.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/pallikaranai";
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // 2. Canonicalize mixed/uppercase /Pallikaranai -> /pallikaranai
  if (/^\/pallikaranai\/?$/i.test(pathname) && pathname !== "/pallikaranai") {
    const url = request.nextUrl.clone();
    url.pathname = "/pallikaranai";
    return NextResponse.redirect(url, 301);
  }

  // 2b. Alternate spelling "pallikarunai" -> canonical "pallikaranai"
  if (/pallikarunai/i.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/pallikarunai/gi, "pallikaranai").toLowerCase();
    return NextResponse.redirect(url, 301);
  }

  // 2c. /courses/pallikaranai is a real page (Pallikaranai courses index)
  if (/^\/courses\/pallikaranai\/?$/i.test(pathname)) {
    if (pathname !== "/courses/pallikaranai") {
      const url = request.nextUrl.clone();
      url.pathname = "/courses/pallikaranai";
      return NextResponse.redirect(url, 301);
    }
    return NextResponse.next();
  }

  // 3. Legacy /courses/{slug} -> Chennai SEO URLs
  const match = pathname.match(/^\/courses\/([^/]+)\/?$/);
  if (!match) return NextResponse.next();

  const slug = match[1];
  const categorySegment = CATEGORY_SEO_SEGMENT[slug];
  const destination = categorySegment
    ? `/${categorySegment}-course-in-chennai`
    : `/${slug}-training-in-chennai`;

  const url = request.nextUrl.clone();
  url.pathname = destination;
  url.search = "";
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    "/courses/:slug",
    "/study-abroad/:slug",
    "/compiler/:slug",
    "/:slug",
  ],
};
