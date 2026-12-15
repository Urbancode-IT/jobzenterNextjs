import CoursesPage from "@/components/courses/CoursesPage";
import CategoryQueryRedirect from "@/components/courses/CategoryQueryRedirect";
import { getCategoryByFilterKey } from "@/components/courses/courseCategories";
import courseCategories from "@/components/courses/courseCategories";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  coursesIndexItemListSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";
import { categorySeoPath } from "@/lib/seo/chennaiUrls";
import { Suspense } from "react";
import { redirect } from "next/navigation";

export const metadata = {
  title: "IT Courses in Chennai | Full Stack, Testing, Cloud & More",
  description:
    "Explore Jobzenter IT courses in Chennai: Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX, CRM and more. Open a category or course to enquire.",
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "IT Courses in Chennai | Jobzenter",
    description:
      "Browse practical IT courses in Chennai with mentor support and placement assistance.",
    url: "https://jobzenter.in/courses",
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Jobzenter IT Courses in Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Courses in Chennai | Jobzenter",
    description:
      "Full Stack, Testing, Cloud, Data and more. Enquire for batches at Jobzenter, Chennai.",
    images: ["https://jobzenter.in/logo.webp"],
  },
};

export default async function Courses({ searchParams }) {
  const params = await searchParams;
  const categoryParam =
    typeof params?.category === "string" ? params.category.trim() : "";

  if (categoryParam) {
    const matched = getCategoryByFilterKey(categoryParam);
    if (matched) {
      redirect(categorySeoPath(matched));
    }
  }

  return (
    <>
      <JsonLd
        id="courses-index-schema"
        data={[
          webPageSchema({
            title: "IT Courses in Chennai | Jobzenter",
            description: metadata.description,
            path: "/courses",
            type: "CollectionPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
          ]),
          coursesIndexItemListSchema(courseCategories),
        ]}
      />

      <Suspense fallback={null}>
        <CategoryQueryRedirect />
        <CoursesPage />
      </Suspense>
    </>
  );
}
