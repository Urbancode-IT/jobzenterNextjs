"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { courseSuffix, normalizeLocation } from "@/lib/seo/locationPaths";

const slides = [
  {
    src: "/hero-banners/mern.jpg",
    title: "MERN Stack Development",
    slug: "mern-stack-development",
  },
  {
    src: "/hero-banners/java-dsa.jpg",
    title: "Java DSA",
    slug: "dsa",
  },
  {
    src: "/hero-banners/python.jpg",
    title: "Python Full Stack",
    slug: "python-fullstack-development",
  },
  {
    src: "/hero-banners/snowflake.jpg",
    title: "Python for Data Analyst",
    slug: "python-for-data-analyst",
  },
];
const AUTO_MS = 5000;

export default function HeroBannerCarousel({ location = "chennai" }) {
  const activeLocation = normalizeLocation(location);
  const placeLabel =
    activeLocation === "pallikaranai" ? "Pallikaranai, Chennai" : "Chennai";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, go]);

  return (
    <div
      className="hero-banner-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-banner-frame">
        {slides.map((slide, i) => (
          <Link
            key={slide.src}
            href={`/${slide.slug}${courseSuffix(activeLocation)}`}
            className={`hero-banner-slide ${i === index ? "is-active" : ""}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <Image
              src={slide.src}
              alt={`${slide.title} training in ${placeLabel}`}
              width={1024}
              height={341}
              className="hero-banner-img"
              priority={i === 0}
              quality={90}
              sizes="(max-width: 1100px) 92vw, 1024px"
            />
          </Link>
        ))}

        <button
          type="button"
          className="hero-banner-nav hero-banner-nav--prev"
          onClick={() => go(-1)}
          aria-label="Previous course banner"
        >
          <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="hero-banner-nav hero-banner-nav--next"
          onClick={() => go(1)}
          aria-label="Next course banner"
        >
          <ChevronRight size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      <div className="hero-banner-dots" role="tablist" aria-label="Course banners">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show banner ${i + 1}`}
            className={`hero-banner-dot ${i === index ? "is-active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
