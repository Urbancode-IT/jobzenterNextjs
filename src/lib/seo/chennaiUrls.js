/**
 * Location-aware SEO URL helpers for Jobzenter categories & courses.
 * Category: /{seo}-course-in-{location}
 * Course:   /{courseSlug}-training-in-{location}
 *
 * Supported locations: chennai (default), pallikaranai.
 * Jobzenter has ONE physical campus (Pallikaranai, Chennai).
 */

import courseCategories, { getCategoryByFilterKey } from "@/components/courses/courseCategories";
import courses from "@/components/courses/coursesData";
import {
  DEFAULT_LOCATION,
  LOCATIONS,
  categorySuffix,
  courseSuffix,
  coursesIndexPath,
  homePathFor,
  locationFromPathname,
  normalizeLocation,
} from "./locationPaths";

export {
  DEFAULT_LOCATION,
  LOCATIONS,
  categorySuffix,
  courseSuffix,
  coursesIndexPath,
  homePathFor,
  locationFromPathname,
  normalizeLocation,
};

/** Internal category slug → public SEO path segment (without suffix) */
export const CATEGORY_SEO_SEGMENT = {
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

// Backwards-compatible Chennai constants
export const COURSE_SUFFIX = courseSuffix("chennai");
export const CATEGORY_SUFFIX = categorySuffix("chennai");

export function categorySeoPath(categoryOrSlug, location = DEFAULT_LOCATION) {
  const slug =
    typeof categoryOrSlug === "string" ? categoryOrSlug : categoryOrSlug?.slug;
  if (!slug) return "/courses";
  const segment = CATEGORY_SEO_SEGMENT[slug] || slug;
  return `/${segment}${categorySuffix(location)}`;
}

export function courseSeoPath(courseOrSlug, location = DEFAULT_LOCATION) {
  const slug =
    typeof courseOrSlug === "string" ? courseOrSlug : courseOrSlug?.slug;
  if (!slug) return "/courses";
  return `/${slug}${courseSuffix(location)}`;
}

export function getCategoryBySeoPath(pathname, location = DEFAULT_LOCATION) {
  const path = pathname?.startsWith("/") ? pathname : `/${pathname || ""}`;
  const suffix = categorySuffix(location);
  if (!path.endsWith(suffix)) return null;
  const segment = path.slice(1, -suffix.length);
  const entry = Object.entries(CATEGORY_SEO_SEGMENT).find(
    ([, seo]) => seo === segment
  );
  if (!entry) return null;
  return courseCategories.find((c) => c.slug === entry[0]) || null;
}

export function getCourseBySeoPath(pathname, location = DEFAULT_LOCATION) {
  const path = pathname?.startsWith("/") ? pathname : `/${pathname || ""}`;
  const suffix = courseSuffix(location);
  if (!path.endsWith(suffix)) return null;
  const slug = path.slice(1, -suffix.length);
  return courses.find((c) => c.slug === slug) || null;
}

export function resolveSeoSlug(seoSlug) {
  const path = `/${seoSlug}`;
  for (const location of LOCATIONS) {
    const category = getCategoryBySeoPath(path, location);
    if (category) return { type: "category", category, path, location };
    const course = getCourseBySeoPath(path, location);
    if (course) {
      const cat = getCategoryByFilterKey(course.category);
      return { type: "course", course, category: cat, path, location };
    }
  }
  return null;
}

export function getCategoryForCourse(course) {
  if (!course) return null;
  const byKey = getCategoryByFilterKey(course.category);
  if (byKey) return byKey;
  // Legacy mismatches (e.g. "Spoken Languages" vs filterKey "Languages")
  return (
    courseCategories.find(
      (c) =>
        c.filterKey === course.category ||
        c.title === course.category ||
        course.category?.includes(c.title) ||
        c.title.includes(course.category)
    ) || null
  );
}

/** Static params for App Router generateStaticParams (all locations) */
export function allSeoStaticParams() {
  const params = [];
  for (const location of LOCATIONS) {
    for (const c of courseCategories) {
      params.push({ seoSlug: categorySeoPath(c, location).slice(1) });
    }
    for (const c of courses) {
      params.push({ seoSlug: courseSeoPath(c, location).slice(1) });
    }
  }
  return params;
}

/** Legacy /courses/{slug} permanent redirects (Chennai canonical). */
export function legacyCourseRedirects() {
  const redirects = [];

  for (const category of courseCategories) {
    redirects.push({
      source: `/courses/${category.slug}`,
      destination: categorySeoPath(category),
      permanent: true,
    });
  }

  for (const course of courses) {
    redirects.push({
      source: `/courses/${course.slug}`,
      destination: courseSeoPath(course),
      permanent: true,
    });
  }

  return redirects;
}
