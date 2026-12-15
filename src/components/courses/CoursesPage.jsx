"use client";

import { useMemo } from "react";
import "./coursePage.css";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import BiIcon from "@/components/common/BiIcon";
import StudentReviews from "@/components/StudentReviews";
import courses from "@/components/courses/coursesData";
import { getUrbancodeCategories } from "@/components/courses/courseCategories";
import { categorySeoPath } from "@/lib/seo/chennaiUrls";
import { locationLabelFull } from "@/lib/seo/homeLocations";
import GoogleRating from "@/components/seo/GoogleRating";

const HERO_ICONS = [
  {
    src: "/courses/hero-icons/react-clear.png",
    alt: "React",
    className: "courses-float-icon courses-float-icon--react",
  },
  {
    src: "/courses/hero-icons/aws-clear.png",
    alt: "AWS",
    className: "courses-float-icon courses-float-icon--aws",
  },
  {
    src: "/courses/hero-icons/uiux-clear.png",
    alt: "UI UX Design",
    className: "courses-float-icon courses-float-icon--uiux",
  },
  {
    src: "/courses/hero-icons/azure-clear.png",
    alt: "Azure",
    className: "courses-float-icon courses-float-icon--azure",
  },
];

const MARQUEE_ITEMS = [
  "Fullstack Development",
  "Software Testing",
  "Cloud & DevOps",
  "Programming Languages",
  "UI/UX Designing",
  "AI and Data Science",
  "Data Engineering",
  "Database",
  "Cybersecurity & Networking",
  "Digital Marketing",
  "CRM",
  "Automation",
  "Languages",
];

const CoursesPage = ({ location = "chennai" }) => {
  const place = locationLabelFull(location);
  const marqueeLoop = useMemo(() => [...MARQUEE_ITEMS, ...MARQUEE_ITEMS], []);

  const categoryCards = useMemo(() => {
    const counts = courses.reduce((acc, course) => {
      acc[course.category] = (acc[course.category] || 0) + 1;
      return acc;
    }, {});

    return getUrbancodeCategories().map((category) => {
      const count = counts[category.filterKey] || 0;
      return {
        slug: category.slug,
        title: category.title,
        desc: category.desc,
        img: category.img || "/courses/Hero.webp",
        href: categorySeoPath(category, location),
        tag: count === 1 ? "1 COURSE" : `${count} COURSES`,
        stack: "Browse courses in this category",
      };
    });
  }, [location]);

  return (
    <div className="courses-landing">
      {/* Hero */}
      <section className="courses-hero" aria-label="Explore courses">
        <div className="courses-hero-stage">
          {HERO_ICONS.map((icon) => (
            <div key={icon.alt} className={icon.className} aria-hidden>
              <div className="courses-float-tile">
                <Image
                  src={icon.src}
                  alt=""
                  width={132}
                  height={132}
                  className="courses-float-img"
                  priority
                />
              </div>
            </div>
          ))}

          <div className="container courses-hero-content">
            <motion.div
              className="courses-hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <p className="courses-hero-eyebrow">
                <span className="courses-hero-eyebrow-dot" aria-hidden />
                Learn. Build. Get Job-Ready.
              </p>
              <h1 className="courses-hero-title">
                IT Courses in {place} with
                <br />
                <span className="courses-hero-accent">Job-Ready</span> Skills
              </h1>
              <p className="courses-hero-subtitle">
                Choose a category below. Each programme page covers who it is
                for, what you practise, and how to enquire for batches in{" "}
                {place}.
              </p>
              <p className="mb-3">
                <GoogleRating />
              </p>

              <div className="courses-hero-actions">
                <button
                  type="button"
                  className="courses-hero-btn courses-hero-btn-primary"
                  onClick={() => {
                    document
                      .getElementById("course-categories")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore categories
                  <BiIcon name="arrow-up-right" aria-hidden />
                </button>
                <Link
                  href="/reach-us"
                  className="courses-hero-btn courses-hero-btn-outline"
                >
                  Let&apos;s talk
                  <BiIcon name="arrow-up-right" aria-hidden />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="courses-direction-bar" aria-label="Course directions">
          <span className="courses-direction-label">FIND YOUR DIRECTION</span>
          <div className="courses-marquee" aria-hidden>
            <div className="courses-marquee-track">
              {marqueeLoop.map((item, index) => (
                <span className="courses-marquee-item" key={`${item}-${index}`}>
                  <span className="courses-marquee-bullet" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13 Urbancode-aligned course categories — same skill-card UI */}
      <section className="courses-showcase" id="course-categories">
        <div className="container">
          <motion.div
            className="courses-showcase-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="courses-showcase-heading">
              <p className="courses-showcase-eyebrow">
                <span className="courses-showcase-eyebrow-mark" aria-hidden />
                OUR COURSES
              </p>
              <h2 className="courses-showcase-title">
                Find the skill.
                <br />
                Make it your advantage.
              </h2>
            </div>

            <div className="courses-showcase-aside">
              <p className="courses-showcase-copy">
                Explore career-focused IT courses designed to help you learn
                in-demand technologies, gain practical experience, and become
                job-ready.
              </p>
              <Link href="/reach-us" className="courses-showcase-guidance">
                Get course guidance
                <BiIcon name="arrow-up-right" aria-hidden />
              </Link>
            </div>
          </motion.div>

          <div className="courses-showcase-grid">
            {categoryCards.map((category, index) => (
              <motion.article
                key={category.href}
                className="courses-skill-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.35) }}
              >
                <Link href={category.href} className="courses-skill-card-link" prefetch={false}>
                  <div className="courses-skill-media">
                    <Image
                      src={category.img}
                      alt={category.title}
                      width={640}
                      height={400}
                      sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
                      className="courses-skill-img"
                    />
                  </div>
                  <span className="courses-skill-tag">{category.tag}</span>
                  <h3 className="courses-skill-title">{category.title}</h3>
                  <p className="courses-skill-desc">{category.desc}</p>
                  <p className="courses-skill-stack">{category.stack}</p>
                  <div className="courses-skill-footer">
                    <span className="courses-skill-explore">Explore courses</span>
                    <span className="courses-skill-cta" aria-hidden>
                      <BiIcon name="arrow-up-right" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SS section content + same card size as home “What our students say” */}
      <StudentReviews
        variant="courses"
        eyebrow="STUDENT PERSPECTIVES"
        title="Every learning journey is personal."
        subtitle="Real stories from learners who built skills, shipped projects, and stepped into job-ready careers with Jobzenter."
      />
    </div>
  );
};

export default CoursesPage;
