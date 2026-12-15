'use client';
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./TopRatedCourse.css";
import { IoArrowForward } from "react-icons/io5";
import { courseSeoPath } from "@/lib/seo/chennaiUrls";
import { locationLabelFull } from "@/lib/seo/homeLocations";

const courses = [
  {
    id: 1,
    title: "Selenium Testing",
    description:
      "Selenium WebDriver, locators, Page Object Model and test-framework design for QA and automation work.",
    img: "/landing/selenium-cube.jpg",
    slug: "selenium",
  },
  {
    id: 2,
    title: "Python Development",
    description:
      "Python Full Stack: core Python, web development and databases, practised through hands-on projects.",
    img: "/landing/python-cube.jpg",
    slug: "python-fullstack-development",
  },
  {
    id: 3,
    title: "MERN Stack",
    description:
      "MongoDB, Express, React and Node.js — build and deploy a complete JavaScript web application.",
    img: "/landing/react-cube.jpg",
    slug: "mern-stack-development",
  },
  {
    id: 4,
    title: "AWS Cloud",
    description:
      "Core AWS services for computing, storage, networking and deployment, taught through guided labs.",
    img: "/landing/aws-cube.jpg",
    slug: "aws",
  },
];

// Checkerboard order exactly as in the reference (image / text alternating):
// [Se image] [Python text] [React image] [AWS text]
// [Selenium text] [Python image] [MERN text] [AWS image]
const cells = [
  { type: "image", course: courses[0] },
  { type: "text", course: courses[1] },
  { type: "image", course: courses[2] },
  { type: "text", course: courses[3] },
  { type: "text", course: courses[0] },
  { type: "image", course: courses[1] },
  { type: "text", course: courses[2] },
  { type: "image", course: courses[3] },
];

const TopRatedCourses = ({
  subtitle = "Browse high-demand IT paths — then open a course page for syllabus and next steps.",
  location = "chennai",
}) => {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="trending-section">
      <div className="container">
        <div className="trending-header text-center">
          <h2
            ref={titleRef}
            className={`trending-title ${titleVisible ? "title-sweep" : ""}`}
          >
            Trending Courses
          </h2>
          <p className="trending-subtitle">
            {subtitle}
          </p>
        </div>

        <div className="trending-checker-grid">
          {cells.map((cell, index) =>
            cell.type === "image" ? (
              <Link
                key={`${cell.course.id}-img-${index}`}
                href={courseSeoPath(cell.course.slug, location)}
                className="checker-cell checker-cell--image"
                aria-label={`${cell.course.title} training in ${locationLabelFull(location)}`}
              >
                <Image
                  src={cell.course.img}
                  alt={cell.course.title}
                  fill
                  sizes="(max-width: 767px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </Link>
            ) : (
              <div key={`${cell.course.id}-txt-${index}`} className="checker-cell checker-cell--text">
                <h3 className="checker-course-title">{cell.course.title}</h3>
                <p className="checker-course-desc">{cell.course.description}</p>
                <Link
                  href={courseSeoPath(cell.course.slug, location)}
                  className="checker-explore-btn"
                >
                  Explore Course <IoArrowForward aria-hidden />
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default TopRatedCourses;
