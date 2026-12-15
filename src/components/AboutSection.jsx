"use client";
import React from "react";
import Image from "next/image";
import "./AboutSection.css";
import Link from "next/link";
import { getCategoryByFilterKey } from "@/components/courses/courseCategories";
import { categorySeoPath } from "@/lib/seo/chennaiUrls";
import { locationLabelFull } from "@/lib/seo/homeLocations";

const courses = [
  {
    title: "Software Testing",
    category: "Testing",
    desc: "Manual QA plus Selenium, Playwright, Java and TypeScript automation, practised on real web applications.",
    image: "/courses/demanding/software-testing.webp",
  },
  {
    title: "Full Stack Development",
    category: "Development",
    desc: "Choose a MERN, MEAN, Java, Python, .NET or React track and build complete applications from database to interface.",
    image: "/courses/demanding/full-stack.webp",
  },
  {
    title: "Data Analytics",
    category: "Data Analytics",
    desc: "Clean data, build dashboards in Power BI or Tableau, and explore Python, AI/ML and Gen AI topics.",
    image: "/courses/demanding/data-analytics.webp",
  },
  {
    title: "Cloud",
    category: "Cloud",
    desc: "Train on AWS, Azure and Google Cloud, then add DevOps tools such as Kubernetes, Jenkins and Terraform.",
    image: "/courses/demanding/cloud.webp",
  },
];

function categoryHref(filterKey, location) {
  const matched = getCategoryByFilterKey(filterKey);
  return matched ? categorySeoPath(matched, location) : "/courses";
}

const AboutSection = ({
  subtitle = "Popular programmes learners enquire about most.",
  location = "chennai",
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  // No card is hovered by default. Only the card under the
  // cursor gets the hover effect; all other cards stay normal.
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const panelRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (panelRef.current) {
      observer.observe(panelRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section py-5">
      <div className="container">
        <div
          ref={panelRef}
          className={`about-demand-panel ${isVisible ? "is-visible" : ""}`}
        >
          <div className="about-demand-header">
            <h2 className={`about-demand-title ${isVisible ? "title-sweep" : ""}`}>
              Demanding Courses
            </h2>
            <p className="about-demand-subtitle">
              {subtitle}
            </p>
          </div>

          <div
            className="about-demand-grid"
            onMouseLeave={() => setActiveIndex(-1)}
          >
            {courses.map((course, i) => (
              <Link
                key={course.title}
                href={categoryHref(course.category, location)}
                className={`demand-card ${activeIndex === i ? "demand-card--active" : ""}`}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex(-1)}
                style={{ textDecoration: "none", animationDelay: `${i * 90}ms` }}
              >
                <div className="demand-card-media">
                  <Image
                    src={course.image}
                    alt={`${course.title} courses in ${locationLabelFull(location)}`}
                    fill
                    sizes="(max-width: 576px) 100vw, (max-width: 991px) 50vw, 25vw"
                    className="demand-card-img"
                    loading="lazy"
                  />
                </div>

                <div className="demand-card-body">
                  <svg
                    className="demand-card-wave"
                    viewBox="0 0 1440 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0,38 C240,62 480,58 720,34 C960,10 1200,6 1440,30 L1440,60 L0,60 Z" />
                  </svg>

                  <h3 className="demand-card-title">{course.title}</h3>
                  <p className="demand-card-desc">{course.desc}</p>
                  <span className="demand-enroll-btn">
                    Enroll Now <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
