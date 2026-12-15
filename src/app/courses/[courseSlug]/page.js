import { notFound, permanentRedirect } from "next/navigation";
import courses from "@/components/courses/coursesData";
import { getCategoryBySlug } from "@/components/courses/courseCategories";
import {
  categorySeoPath,
  courseSeoPath,
} from "@/lib/seo/chennaiUrls";

/**
 * Legacy flat /courses/{slug} routes permanently redirect to Chennai SEO URLs.
 * Canonical pages live under /[seoSlug].
 */
export default async function LegacyCourseSlugRedirect({ params }) {
  const { courseSlug } = await params;
  const category = getCategoryBySlug(courseSlug);
  if (category) {
    permanentRedirect(categorySeoPath(category));
  }

  const course = courses.find((c) => c.slug === courseSlug);
  if (course) {
    permanentRedirect(courseSeoPath(course));
  }

  notFound();
}
