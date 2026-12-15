import {
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_SAME_AS,
  SITE_URL,
  absoluteUrl,
  DEFAULT_OG_IMAGE,
} from "./site.js";
import {
  categorySeoPath,
  courseSeoPath,
} from "./chennaiUrls.js";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: DEFAULT_OG_IMAGE,
    },
    image: DEFAULT_OG_IMAGE,
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    address: {
      "@type": "PostalAddress",
      ...SITE_ADDRESS,
    },
    sameAs: SITE_SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/** Single graph for root layout — one Organization + one WebSite */
export function rootEntityGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema()],
  };
}

export function webPageSchema({
  title,
  description,
  path,
  type = "WebPage",
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/**
 * FAQPage schema. Pass exactly the Q&As that are rendered on the page —
 * accepts { question, answer } or { q, a } items.
 */
export function faqPageSchema(items = []) {
  const entities = items
    .map((item) => ({
      question: String(item.question ?? item.q ?? "").trim(),
      answer: String(item.answer ?? item.a ?? "").trim(),
    }))
    .filter((item) => item.question && item.answer)
    .map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }));

  if (!entities.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entities,
  };
}

/**
 * Local campus entity — the ONLY physical Jobzenter location (Pallikaranai,
 * Chennai). No geo coordinates, ratings or opening hours are invented.
 */
export function campusSchema(location = "chennai") {
  const isPallikaranai = location === "pallikaranai";
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${SITE_URL}/#campus`,
    name: isPallikaranai
      ? `${SITE_NAME} – IT Training Institute, Pallikaranai`
      : `${SITE_NAME} – IT Training Institute, Chennai`,
    url: isPallikaranai ? absoluteUrl("/pallikaranai") : SITE_URL,
    image: DEFAULT_OG_IMAGE,
    logo: DEFAULT_OG_IMAGE,
    description: SITE_DESCRIPTION,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      ...SITE_ADDRESS,
    },
    areaServed: isPallikaranai
      ? [
          { "@type": "Place", name: "Pallikaranai, Chennai" },
          { "@type": "City", name: "Chennai" },
        ]
      : { "@type": "City", name: "Chennai" },
    sameAs: SITE_SAME_AS,
  };
}

export function itemListSchema({ name, description = "", items = [] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Course schema from existing course object only.
 * Does not invent fees, ratings, or placement guarantees.
 */
export function courseSchema(course, location = "chennai", overrides = {}) {
  if (!course?.title) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: overrides.name || course.title,
    description:
      overrides.description ||
      course.description ||
      course.aboutData?.content1 ||
      "",
    provider: { "@id": ORG_ID },
    url: absoluteUrl(courseSeoPath(course, location)),
  };

  if (course.img) {
    data.image = course.img.startsWith("http")
      ? course.img
      : absoluteUrl(course.img);
  }

  if (course.duration) {
    data.timeRequired = course.duration;
  }

  if (course.whatYouLearnData?.length) {
    data.teaches = course.whatYouLearnData
      .map((item) => item.title)
      .filter(Boolean);
  }

  return data;
}

export function courseCategoryItemListSchema(
  category,
  coursesInCategory = [],
  location = "chennai",
  overrides = {}
) {
  const label = location === "pallikaranai" ? "Pallikaranai" : "Chennai";
  const elements = coursesInCategory.slice(0, 20).map((course, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(courseSeoPath(course, location)),
    name: course.title,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.title} Course in ${label} | ${SITE_NAME}`,
    description:
      overrides.description || category.desc || category.tagline || "",
    url: absoluteUrl(categorySeoPath(category, location)),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: elements,
    },
  };
}

export function coursesIndexItemListSchema(categories, location = "chennai") {
  const place = location === "pallikaranai" ? "Pallikaranai, Chennai" : "Chennai";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} IT Course Categories in ${place}`,
    description: `Browse IT training course categories offered by Jobzenter in ${place}.`,
    itemListElement: categories.map((category, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(categorySeoPath(category, location)),
      name: category.title,
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };

  if (image) {
    data.image = image.startsWith("http") ? image : absoluteUrl(image);
  }
  if (datePublished) data.datePublished = datePublished;
  if (dateModified || datePublished) {
    data.dateModified = dateModified || datePublished;
  }

  return data;
}

/** Parse blog dates like "31 Oct 2025" / "24 dec 2025" to ISO date when possible */
export function parseBlogDate(dateStr) {
  if (!dateStr) return undefined;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().slice(0, 10);
}
