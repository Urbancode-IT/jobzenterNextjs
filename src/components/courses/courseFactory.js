/**
 * Compact course stub factory — used for catalogue entries.
 * Detailed curricula for flagship courses stay in coursesData.js.
 *
 * FAQs and the overview paragraph are generated per course (title, topics and
 * category) in `courseFaqContent.js`, so stub courses no longer share one
 * identical FAQ set. The module outline is intentionally unchanged.
 */
import { buildCourseFaqs, buildCourseOverview } from "./courseFaqContent";

export function createCourse({
  id,
  title,
  slug,
  category,
  description,
  img = "",
  rating = "4.8",
  students = "500",
  duration = "3 months",
  isNew = false,
  topic,
  highlights = [],
  faqs,
}) {
  const overview = buildCourseOverview({ title, category, description });

  const learn =
    highlights.length > 0
      ? highlights.slice(0, 6).map((h, i) => ({
          title: h,
          desc: `Guided practice with ${h} as part of ${title}.`,
          icon: ["bi bi-code-slash", "bi bi-lightning", "bi bi-diagram-3", "bi bi-database", "bi bi-cloud", "bi bi-briefcase"][i % 6],
        }))
      : [
          { title: "Foundations", desc: "Core concepts and tools.", icon: "bi bi-info-circle" },
          { title: "Hands-on Labs", desc: "Practice with real exercises.", icon: "bi bi-terminal" },
          { title: "Projects", desc: "Build portfolio-ready work.", icon: "bi bi-folder" },
          { title: "Career Support", desc: "Interview and placement guidance.", icon: "bi bi-briefcase" },
        ];

  return {
    id,
    title,
    slug,
    category,
    description,
    img,
    rating,
    students,
    duration,
    isNew,
    locked: true,
    aboutData: {
      topic: topic || title,
      content1: overview.content1,
      content2: overview.content2,
    },
    whatYouLearnData: learn,
    courseContentData: [
      {
        id: `${slug}-1`,
        title: "Getting Started",
        icon: "bi bi-info-circle",
        defaultOpen: true,
        items: ["Course overview and setup", "Tools and environment", "Learning roadmap"],
      },
      {
        id: `${slug}-2`,
        title: "Core Skills",
        icon: "bi bi-lightning",
        items: highlights.slice(0, 4).length
          ? highlights.slice(0, 4)
          : ["Core concepts", "Practical exercises", "Best practices", "Mini project"],
      },
      {
        id: `${slug}-3`,
        title: "Projects & Career",
        icon: "bi bi-briefcase",
        items: ["Capstone / portfolio project", "Interview preparation", "Jobzenter certificate of completion"],
      },
    ],
    faqData: faqs || buildCourseFaqs({ title, category, duration, highlights }),
    // true when the FAQs above are the generic generated set (not hand-written)
    faqGenerated: !faqs,
  };
}
