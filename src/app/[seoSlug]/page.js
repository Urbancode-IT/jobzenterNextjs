import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import courses from "@/components/courses/coursesData";
import CategoryCoursesPage from "@/components/courses/CategoryCoursesPage";
import EnquiryButton from "@/app/courses/[courseSlug]/EnquiryButton";
import CourseAccordion from "@/app/courses/[courseSlug]/CourseAccordion";
import Questions from "@/components/courses/Questions";
import AnimatedHeading from "@/components/AnimatedHeading";
import BiIcon from "@/components/common/BiIcon";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  courseCategoryItemListSchema,
  courseSchema,
  faqPageSchema,
  webPageSchema,
} from "@/lib/seo/structuredData";
import {
  allSeoStaticParams,
  categorySeoPath,
  courseSeoPath,
  coursesIndexPath,
  getCategoryForCourse,
  resolveSeoSlug,
} from "@/lib/seo/chennaiUrls";
import {
  buildCategoryFaqs,
  buildCourseLocationCopy,
  formatLocationCardDescription,
  locationLabel,
  locationLabelFull,
} from "@/lib/seo/homeLocations";
import { buildCoursePageFaqs } from "@/lib/seo/courseFaqs";
import "@/app/courses/[courseSlug]/styles.css";

const META_DESCRIPTION_LIMIT = 160;

function clipDescription(text, limit = META_DESCRIPTION_LIMIT) {
  const value = String(text || "").replace(/\s+/g, " ").trim();
  if (value.length <= limit) return value;

  // Prefer ending on a complete sentence.
  const sentences = value.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [];
  let whole = "";
  for (const sentence of sentences) {
    const next = `${whole}${whole ? " " : ""}${sentence.trim()}`;
    if (next.length > limit) break;
    whole = next;
  }
  if (whole.length >= Math.min(60, limit * 0.4)) return whole;

  // Otherwise cut at a word boundary.
  const cut = value.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(" ");
  let trimmed = (lastSpace > limit * 0.5 ? cut.slice(0, lastSpace) : cut).replace(
    /[,;:\s-]+$/,
    ""
  );
  // Do not end the snippet on a dangling connector word.
  trimmed = trimmed.replace(/\s+(?:and|with|for|to|the|a|an|of|in|on|&)$/i, "");
  return `${trimmed.replace(/[,;:\s-]+$/, "")}…`;
}
/**
 * Meta description that always names the page's location. If the source text
 * already mentions Chennai/Pallikaranai it is re-targeted to the active
 * location; otherwise a short location tail is added AFTER trimming, so the
 * tail is never cut off.
 */
function buildMetaDescription(rawText, location) {
  const raw = String(rawText || "").replace(/\s+/g, " ").trim();
  if (/Chennai|Pallikaranai/.test(raw)) {
    return clipDescription(formatLocationCardDescription(raw, location));
  }
  const tail = ` Jobzenter, ${locationLabelFull(location)}.`;
  const base = clipDescription(
    raw.replace(/[.…\s]+$/, ""),
    META_DESCRIPTION_LIMIT - tail.length
  ).replace(/[.…\s]+$/, "");
  return `${base}.${tail}`;
}

export async function generateStaticParams() {
  return allSeoStaticParams();
}

export async function generateMetadata({ params }) {
  const { seoSlug } = await params;
  const resolved = resolveSeoSlug(seoSlug);

  if (!resolved) {
    return { title: "Page Not Found", robots: { index: false, follow: false } };
  }

  const { location, path } = resolved;
  const place = locationLabelFull(location);

  if (resolved.type === "category") {
    const { category } = resolved;
    const description = buildMetaDescription(
      (
        category.desc ||
        category.tagline ||
        `${category.title} courses at Jobzenter with practical training and placement assistance.`
      )
        .replace(/guaranteed placement support/gi, "placement assistance")
        .replace(/100%\s+placement[^.]*/gi, "placement assistance"),
      location
    );    const title = `${category.title} Courses in ${place} | Jobzenter`;

    return {
      title,
      description,
      alternates: { canonical: path },
      openGraph: {
        title,
        description,
        url: `https://jobzenter.in${path}`,
        siteName: "Jobzenter",
        type: "website",
        locale: "en_IN",
        images: [{ url: "https://jobzenter.in/logo.webp", alt: category.title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const { course } = resolved;
  const description = buildMetaDescription(
    course.description ||
      `${course.title} training at Jobzenter with hands-on learning and placement assistance.`,
    location
  );  const title = `${course.title} Training in ${place} | Jobzenter`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `https://jobzenter.in${path}`,
      siteName: "Jobzenter",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: course.img
            ? course.img.startsWith("http")
              ? course.img
              : `https://jobzenter.in${course.img}`
            : "https://jobzenter.in/logo.webp",
          alt: `${course.title} training in ${place}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function SeoLandingPage({ params }) {
  const { seoSlug } = await params;
  const resolved = resolveSeoSlug(seoSlug);
  if (!resolved) notFound();

  const { location, path } = resolved;
  const place = locationLabelFull(location);

  if (resolved.type === "category") {
    const { category } = resolved;
    const relatedCourses = courses.filter(
      (c) => c.category === category.filterKey
    );
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "Courses", path: coursesIndexPath(location) },
      { name: category.title, path },
    ];
    const categoryFaqs = buildCategoryFaqs(category, location);

    return (
      <>
        <JsonLd
          id={`category-${category.slug}-${location}-schema`}
          data={[
            webPageSchema({
              title: `${category.title} Courses in ${place}`,
              description: formatLocationCardDescription(
                category.desc || category.tagline || "",
                location
              ),
              path,
              type: "CollectionPage",
            }),
            breadcrumbSchema(crumbs),
            courseCategoryItemListSchema(category, relatedCourses, location),
            faqPageSchema(categoryFaqs),
          ]}
        />
        <CategoryCoursesPage
          key={`${category.slug}-${location}`}
          category={category}
          location={location}
        />
      </>
    );
  }

  const { course } = resolved;
  const category = getCategoryForCourse(course);
  const categoryPath = category ? categorySeoPath(category, location) : coursesIndexPath(location);
  const heroTitle = course.aboutData?.topic || course.title;
  const heroLead =
    course.aboutData?.content1 ||
    course.description ||
    `${course.title} training in ${place} with practical projects and career support at Jobzenter.`;
  const ratingText = course.rating ? `${course.rating}/5` : null;
  const studentsText = course.students ? `${course.students}+ students` : null;
  const durationValue = course.duration || "Flexible batches";
  const locationCopy = buildCourseLocationCopy(course, location);
  const courseFaqs = buildCoursePageFaqs(course, location);

  const sameCategoryCourses = category
    ? courses.filter((c) => c.category === category.filterKey)
    : courses;
  const idx = sameCategoryCourses.findIndex((c) => c.slug === course.slug);
  const prevCourse = idx > 0 ? sameCategoryCourses[idx - 1] : null;
  const nextCourse =
    idx >= 0 && idx < sameCategoryCourses.length - 1
      ? sameCategoryCourses[idx + 1]
      : null;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Courses", path: coursesIndexPath(location) },
    ...(category
      ? [{ name: category.title, path: categoryPath }]
      : []),
    { name: course.title, path },
  ];

  return (
    <div className="single-coursepage bg-gray px-3 px-md-4 px-lg-5 py-3 py-md-4 mt-1 mt-md-2">
      <JsonLd
        id={`course-${course.slug}-${location}-schema`}
        data={[
          courseSchema(course, location, {
            description: formatLocationCardDescription(
              course.description || course.aboutData?.content1 || "",
              location
            ),
          }),
          breadcrumbSchema(crumbs),
          webPageSchema({
            title: `${course.title} Training in ${place}`,
            description: formatLocationCardDescription(
              course.description || "",
              location
            ),
            path,
          }),
          faqPageSchema(courseFaqs),
        ]}
      />

      <div className="container py-2 py-md-3 py-lg-4">
        <div className="course-hero">
          <div className="course-hero-inner">
            <div className="row g-4 g-lg-5 align-items-start">
              <div className="col-12 col-lg-7 course-hero-copy">
                <div className="course-eyebrow">
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="text-muted">
                    {ratingText ? `${ratingText}` : "Top rated"}
                    {studentsText ? ` • ${studentsText}` : ""}
                    {` • ${locationLabel(location)}`}
                  </span>
                </div>

                <h1 className="course-title">
                  {course.title}{" "}
                  <span className="course-title-strong">Training in {place}</span>
                </h1>

                <p className="course-lead mb-0">{heroLead}</p>
                {heroTitle && heroTitle !== course.title ? (
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: "0.95rem" }}>
                    Focus: {heroTitle}
                  </p>
                ) : null}

                <div className="course-cta-row">
                  <EnquiryButton
                    courseName={course.title}
                    label="Enroll now"
                    variant="secondary"
                    className="course-primary-cta"
                  />
                  <EnquiryButton
                    courseName={course.title}
                    openBrochure
                    label="Get Brochure"
                    variant="secondary"
                    className="course-brochure-cta"
                  />
                </div>
              </div>

              <div className="col-12 col-lg-5">
                <div className="card shadow-md px-3 px-md-4 py-3 py-md-4 rounded-4 rounded-lg-5 border-0 sticky-lg-top course-hero-media">
                  {course.img ? (
                    <Image
                      src={course.img}
                      alt={`${course.title} training in ${place} at Jobzenter`}
                      width={500}
                      height={300}
                      className="card-img-top rounded-4 my-1 img-fluid w-100"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="rounded-4 my-1 w-100"
                      style={{
                        height: 300,
                        background:
                          "linear-gradient(135deg, #f7f7f0 0%, #efefe6 100%)",
                        border: "1px dashed rgba(0, 0, 0, 0.12)",
                      }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-spacing">
          <h2 className="h5 fw-semibold mb-2">{locationCopy.heading}</h2>
          {locationCopy.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-muted mb-2"
              style={{ fontSize: "0.95rem", lineHeight: 1.7 }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="section-spacing course-highlights">
          <h2 className="course-highlights-title">Course Highlights</h2>
          <div className="course-highlights-grid">
            {[
              { icon: "clock-history", label: "Duration", value: durationValue },
              {
                icon: "mortarboard-fill",
                label: "Mentor",
                value: "Mentor-led training",
              },
              {
                icon: "laptop",
                label: "Class mode",
                value: "Confirm at enquiry",
              },
              {
                icon: "calendar2-check-fill",
                label: "Timing",
                value: "Shared at enquiry",
              },
              { icon: "translate", label: "Language", value: "Tamil/English" },
              {
                icon: "geo-alt-fill",
                label: "Location",
                value: "Pallikaranai, Chennai",
              },
              {
                icon: "award",
                label: "Qualification",
                value: "Freshers/Experienced",
              },
              {
                icon: "check-circle-fill",
                label: "Placement",
                value: "Placement assistance",
              },
            ].map((item) => (
              <article className="course-highlight-card" key={item.label}>
                <div className="course-highlight-icon" aria-hidden="true">
                  <BiIcon name={item.icon} />
                </div>
                <p className="course-highlight-label">{item.label}</p>
                <p className="course-highlight-value">{item.value}</p>
              </article>
            ))}
          </div>
        </div>

        {course.whatYouLearnData && (
          <div className="section-spacing wyl-section">
            <h2 className="wyl-heading">
              What You&apos;ll <span className="wyl-heading-accent">Learn</span>
            </h2>
            <div className="wyl-grid">
              {course.whatYouLearnData.map((t, i) => (
                <article className="wyl-card" key={i}>
                  <div className="wyl-card-icon" aria-hidden="true">
                    <BiIcon name={t.icon || "stars"} />
                  </div>
                  <div className="wyl-card-copy">
                    <h3 className="wyl-card-title">{t.title}</h3>
                    <p className="wyl-card-desc">{t.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {course.courseContentData && (
          <div className="section-spacing">
            <AnimatedHeading
              text="Course Content"
              className="fw-semibold mb-3 mb-md-4 text-center text-lg-start"
              highlightCount={0}
            />
            <CourseAccordion courseContentData={course.courseContentData} />
          </div>
        )}

        <div className="section-spacing">
          <h2 className="h5 fw-semibold mb-2">Career support in {place}</h2>
          <p className="text-muted mb-2" style={{ fontSize: "0.95rem" }}>
            After training, explore Jobzenter career support:{" "}
            <Link
              href="/career-lab/interview-preparation"
              className="course-nav-link"
            >
              Interview Preparation
            </Link>
            {" · "}
            <Link href="/career-lab/mock-interviews" className="course-nav-link">
              Mock Interviews
            </Link>
            {" · "}
            <Link href="/career-lab/resume-building" className="course-nav-link">
              Resume Building
            </Link>
            {" · "}
            <Link
              href="/career-lab/placement-preparation"
              className="course-nav-link"
            >
              Placement Preparation
            </Link>
            {" · "}
            <Link href="/placement" className="course-nav-link">
              Placement Assistance
            </Link>
            {category ? (
              <>
                {" · "}
                <Link href={categoryPath} className="course-nav-link">
                  More {category.title} courses in {place}
                </Link>
              </>
            ) : null}
          </p>
        </div>

        <Questions data={courseFaqs} />

        <div className="section-spacing">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {prevCourse && (
                <Link
                  href={courseSeoPath(prevCourse, location)}
                  className="course-nav-link"
                >
                  ← {prevCourse.title}
                </Link>
              )}
            </div>
            <div>
              {nextCourse && (
                <Link
                  href={courseSeoPath(nextCourse, location)}
                  className="course-nav-link"
                >
                  {nextCourse.title} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
