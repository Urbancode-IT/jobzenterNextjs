import CoursesPage from "@/components/courses/CoursesPage";
import courseCategories from "@/components/courses/courseCategories";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  coursesIndexItemListSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";

const PATH = "/courses/pallikaranai";

export const metadata = {
  title: "IT Courses in Pallikaranai, Chennai | Jobzenter",
  description:
    "Explore Jobzenter IT courses in Pallikaranai, Chennai: Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX, CRM and more. Open a category or course to enquire.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "IT Courses in Pallikaranai, Chennai | Jobzenter",
    description:
      "Browse practical IT courses at Jobzenter, Pallikaranai, Chennai with mentor support and placement assistance.",
    url: `https://jobzenter.in${PATH}`,
    siteName: "Jobzenter",
    type: "website",
    images: [
      {
        url: "https://jobzenter.in/logo.webp",
        alt: "Jobzenter IT Courses in Pallikaranai, Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Courses in Pallikaranai, Chennai | Jobzenter",
    description:
      "Full Stack, Testing, Cloud, Data and more. Enquire for batches at Jobzenter, Pallikaranai.",
    images: ["https://jobzenter.in/logo.webp"],
  },
};

export default function PallikaranaiCourses() {
  return (
    <>
      <JsonLd
        id="courses-index-pallikaranai-schema"
        data={[
          webPageSchema({
            title: "IT Courses in Pallikaranai, Chennai | Jobzenter",
            description: metadata.description,
            path: PATH,
            type: "CollectionPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/pallikaranai" },
            { name: "Courses", path: PATH },
          ]),
          coursesIndexItemListSchema(courseCategories, "pallikaranai"),
        ]}
      />
      <CoursesPage location="pallikaranai" />
    </>
  );
}
