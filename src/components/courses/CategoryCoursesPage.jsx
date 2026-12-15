"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import courses from "./coursesData";
import courseCategories from "./courseCategories";
import BiIcon from "@/components/common/BiIcon";
import EnquiryButton from "@/app/courses/[courseSlug]/EnquiryButton";
import { categorySeoPath, courseSeoPath, coursesIndexPath } from "@/lib/seo/chennaiUrls";
import {
  buildCategoryFaqs,
  formatLocationCardDescription,
  formatLocationCardTitle,
  locationLabelFull,
} from "@/lib/seo/homeLocations";
import "./categoryPage.css";

function formatStudentCount(value) {
  const n = Number(String(value || "").replace(/[^\d]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k`;
  return String(n);
}

const FAQ_PAGE_SIZE = 4;

export default function CategoryCoursesPage({ category, location = "chennai" }) {
  const [openFaq, setOpenFaq] = useState(-1);
  const [faqPage, setFaqPage] = useState(0);
  const [search, setSearch] = useState("");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const catsTrackRef = useRef(null);

  const categoryCourses = useMemo(() => {
    const list = courses.filter((course) => course.category === category.filterKey);
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (course) =>
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q)
    );
  }, [category.filterKey, search]);

  const tagline = formatLocationCardDescription(
    category.tagline ||
      category.desc ||
      "Explore industry-ready programmes with hands-on projects and placement assistance.",
    location
  );

  const faqs = useMemo(() => buildCategoryFaqs(category, location), [category, location]);
  const faqPages = Math.max(1, Math.ceil(faqs.length / FAQ_PAGE_SIZE));
  const goToFaqPage = (next) => {
    if (next < 0 || next >= faqPages) return;
    setFaqPage(next);
    setOpenFaq(-1);
  };

  const updateCatsScrollState = useCallback(() => {
    const el = catsTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const el = catsTrackRef.current;
    if (!el) return;
    updateCatsScrollState();
    el.addEventListener("scroll", updateCatsScrollState, { passive: true });
    window.addEventListener("resize", updateCatsScrollState);
    return () => {
      el.removeEventListener("scroll", updateCatsScrollState);
      window.removeEventListener("resize", updateCatsScrollState);
    };
  }, [updateCatsScrollState, category.slug]);

  useEffect(() => {
    const el = catsTrackRef.current;
    if (!el) return;
    const active = el.querySelector(".category-chip.active");
    if (active instanceof HTMLElement) {
      active.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [category.slug]);

  const scrollCats = (dir) => {
    const el = catsTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(220, el.clientWidth * 0.55), behavior: "smooth" });
  };

  const goToCategory = (slug) => {
    if (slug === category.slug) return;
    // Full navigation avoids soft-nav hang (Software Testing was landing on FAQ)
    window.location.assign(categorySeoPath(slug, location));
  };

  return (
    <div className="category-page" key={category.slug}>
      <section className="category-hero">
        <div className="container text-center">
          <h1 className="category-title">
            {category.title} Courses in {locationLabelFull(location)}
          </h1>
          <p className="category-lead">{tagline}</p>
        </div>
      </section>

      <section className="category-main">
        <div className="container">
          <div className="category-toolbar">
            <h2 className="category-sidebar-heading">Categories</h2>
            <label className="category-search">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your course"
                aria-label="Search courses in this category"
              />
              <span className="category-search-btn" aria-hidden>
                <BiIcon name="search" />
              </span>
            </label>
          </div>

          <div className="category-chips-bar" aria-label="Course categories">
            <button
              type="button"
              className="category-chips-arrow"
              onClick={() => scrollCats(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll categories left"
            >
              <BiIcon name="chevron-left" aria-hidden />
            </button>

            <nav className="category-chips-track" ref={catsTrackRef}>
              {courseCategories.map((item) => {
                const isActive = item.slug === category.slug;
                return (
                  <Link
                    key={item.slug}
                    href={categorySeoPath(item, location)}
                    prefetch
                    onClick={(e) => {
                      e.preventDefault();
                      goToCategory(item.slug);
                    }}
                    className={`category-chip ${isActive ? "active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              className="category-chips-arrow"
              onClick={() => scrollCats(1)}
              disabled={!canScrollRight}
              aria-label="Scroll categories right"
            >
              <BiIcon name="chevron-right" aria-hidden />
            </button>
          </div>

          <div className="category-content">
            {categoryCourses.length === 0 ? (
              <div className="category-empty">
                <p>No courses found.</p>
                <Link href={coursesIndexPath(location)} className="category-empty-link">
                  Browse all courses
                </Link>
              </div>
            ) : (
              <div className="category-course-grid">
                {categoryCourses.map((course) => {
                  const isNew = Boolean(course.isNew) || Number(course.id) >= 52;
                  const duration =
                    course.duration ||
                    (category.filterKey === "Development" || category.filterKey === "Cloud"
                      ? "6 months"
                      : "3 months");
                  const imgSrc = course.img && course.img.length > 0 ? course.img : null;

                  const cardTitle = formatLocationCardTitle(course.title, location);
                  const cardDesc = formatLocationCardDescription(course.description, location);
                  const cardHref = courseSeoPath(course, location);

                  return (
                    <article className="uc-course-card" key={course.id}>
                      <Link
                        href={cardHref}
                        className="uc-course-media-link"
                      >
                        <div className="uc-course-media">
                          {isNew && <span className="uc-course-badge">NEW</span>}
                          {imgSrc ? (
                            <Image
                              src={imgSrc}
                              alt={cardTitle}
                              fill
                              sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, (max-width: 1199px) 33vw, 25vw"
                              className="uc-course-image"
                            />
                          ) : (
                            <div className="uc-course-image-placeholder" aria-hidden="true" />
                          )}
                        </div>
                      </Link>

                      <div className="uc-course-body">
                        <Link href={cardHref} className="uc-course-title-link">
                          <h3 className="uc-course-title">{cardTitle}</h3>
                        </Link>
                        <p className="uc-course-desc">{cardDesc}</p>

                        <div className="uc-course-meta">
                          <span className="uc-meta-pill uc-meta-rating">
                            <BiIcon name="stars" aria-hidden />
                            {course.rating || "4.8"}
                          </span>
                          <span className="uc-meta-pill uc-meta-students">
                            <BiIcon name="people" aria-hidden />
                            {formatStudentCount(course.students)}
                          </span>
                        </div>

                        <div className="uc-course-footer">
                          <span className="uc-course-duration">
                            <BiIcon name="clock-history" aria-hidden />
                            {duration}
                          </span>
                          <EnquiryButton
                            courseName={course.title}
                            label="Enroll Now"
                            variant="secondary"
                            className="uc-enroll-btn"
                          />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="category-faq" aria-labelledby="category-faq-heading">
          <div className="container">
            <div className="category-faq-grid">
              <div className="category-faq-intro">
                <p className="category-faq-kicker">Let&apos;s get you more info</p>
                <h2 id="category-faq-heading">
                  Frequently
                  <br />
                  Asked Questions
                </h2>
                <p>
                  Have a question? Reach us and we&apos;ll get back to you as soon as
                  possible.
                </p>
                <Link href="/reach-us" className="category-faq-cta">
                  Send enquiry
                  <BiIcon name="chevron-right" aria-hidden />
                </Link>
              </div>

              <div className="category-faq-list">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  const onPage = Math.floor(index / FAQ_PAGE_SIZE) === faqPage;
                  return (
                    <div
                      key={faq.question}
                      hidden={!onPage}
                      style={onPage ? undefined : { display: "none" }}
                      className={`category-faq-item ${isOpen ? "open" : ""}`}
                    >
                      <button
                        type="button"
                        className="category-faq-question"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{faq.question}</span>
                        <span
                          className={`category-faq-arrow ${isOpen ? "is-open" : ""}`}
                          aria-hidden
                        >
                          <BiIcon name="chevron-down" size={18} />
                        </span>
                      </button>
                      <div
                        className={`category-faq-answer ${isOpen ? "is-open" : ""}`}
                        hidden={!isOpen}
                      >
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
                {faqPages > 1 && (
                  <div className="category-faq-nav" aria-label="FAQ pagination">
                    <button type="button" className="category-faq-nav-btn" onClick={() => goToFaqPage(faqPage - 1)} disabled={faqPage === 0} aria-label="Previous FAQ questions">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
                    </button>
                    <button type="button" className="category-faq-nav-btn" onClick={() => goToFaqPage(faqPage + 1)} disabled={faqPage === faqPages - 1} aria-label="Next FAQ questions">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
