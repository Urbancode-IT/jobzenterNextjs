import { recentBlogs } from "../components/blogs/blogsData";
import courses from "../components/courses/coursesData";
import courseCategories from "../components/courses/courseCategories";
import { getAllDestinationSlugs } from "../data/studyAbroadDestinations";
import { getAllMbbsDestinationSlugs } from "../data/mbbsDestinations";
import { parseBlogDate } from "../lib/seo/structuredData";
import { LOCATIONS, categorySeoPath, courseSeoPath } from "../lib/seo/chennaiUrls";

/** Blog routes that have a verified App Router page under src/app/blogs. */
const VERIFIED_BLOG_LINKS = new Set([
  "/blogs/full-stack-courses",
  "/blogs/software-testing",
  "/blogs/aws-devops",
  "/blogs/business-inteligence",
  "/blogs/ccna",
  "/blogs/medical-billing",
  "/blogs/full-stack-trends",
  "/blogs/breaking",
  "/blogs/automation-testing",
  "/blogs/personalized-learning",
  "/blogs/fobo-upskilling-race",
]);

function entry(url, { priority = 0.7, changeFrequency = "weekly", lastModified } = {}) {
  return {
    url,
    lastModified: lastModified || new Date(),
    changeFrequency,
    priority,
  };
}

export default function sitemap() {
  const siteUrl = "https://jobzenter.in";

  const staticPages = [
    { path: "/", priority: 1.0, changeFrequency: "daily" },
    { path: "/courses", priority: 0.9 },
    { path: "/courses/pallikaranai", priority: 0.9 },
    { path: "/aboutus", priority: 0.8 },
    { path: "/our-team", priority: 0.7 },
    { path: "/our-students", priority: 0.7 },
    { path: "/reach-us", priority: 0.8 },
    { path: "/placement", priority: 0.8 },
    { path: "/pallikaranai", priority: 0.9 },
    { path: "/blogs", priority: 0.8 },
    { path: "/study-abroad/chennai", priority: 0.8 },
    { path: "/study-abroad/pallikaranai", priority: 0.8 },
    { path: "/career-lab", priority: 0.85 },
    { path: "/career-lab/placement-preparation", priority: 0.8 },
    { path: "/career-lab/interview-preparation", priority: 0.8 },
    { path: "/career-lab/resume-building", priority: 0.8 },
    { path: "/career-lab/mock-interviews", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-conditions", priority: 0.3, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
  ];

  const staticUrls = staticPages.map((page) =>
    entry(`${siteUrl}${page.path}`, {
      priority: page.priority,
      changeFrequency: page.changeFrequency || "weekly",
    })
  );

  // Both location versions (Chennai + Pallikaranai) have genuinely different
  // titles, headings, descriptions, FAQs and internal links, and each one is
  // self-canonical.
  const courseCategoryUrls = LOCATIONS.flatMap((location) =>
    courseCategories.map((category) =>
      entry(`${siteUrl}${categorySeoPath(category, location)}`, {
        priority: location === "chennai" ? 0.8 : 0.7,
      })
    )
  );

  const courseUrls = LOCATIONS.flatMap((location) =>
    courses.map((course) =>
      entry(`${siteUrl}${courseSeoPath(course, location)}`, {
        priority: location === "chennai" ? 0.75 : 0.65,
      })
    )
  );

  const studyAbroadUrls = getAllDestinationSlugs().map((slug) =>
    entry(`${siteUrl}/study-abroad/${slug}`, { priority: 0.7 })
  );

  const mbbsUrls = getAllMbbsDestinationSlugs().map((slug) =>
    entry(`${siteUrl}/study-abroad/mbbs/${slug}`, { priority: 0.7 })
  );

  const blogUrls = recentBlogs
    .filter((blog) => VERIFIED_BLOG_LINKS.has(blog.link))
    .map((blog) => {
      const iso = parseBlogDate(blog.date);
      return entry(`${siteUrl}${blog.link}`, {
        priority: 0.7,
        lastModified: iso ? new Date(iso) : new Date(),
      });
    });

  return [
    ...staticUrls,
    ...courseCategoryUrls,
    ...courseUrls,
    ...studyAbroadUrls,
    ...mbbsUrls,
    ...blogUrls,
  ];
}
