"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BiIcon from "@/components/common/BiIcon";
import "./HeroAbout.css";

const FEATURE_PILLS = [
  "Industry-aligned curriculum",
  "Hands-on projects",
  "Placement assistance",
];

const STATS = [
  {
    icon: "mortarboard-fill",
    value: "4.9",
    label: "Google rating",
  },
  {
    icon: "graph-up-arrow",
    value: "51",
    label: "Google reviews",
  },
  {
    icon: "people",
    value: "1",
    label: "Pallikaranai campus",
  },
];

const FAMILY_AVATARS = [
  { src: "/feed1.webp", alt: "JobZenter learner" },
  { src: "/feed2.webp", alt: "JobZenter learner" },
  { src: "/feed3.webp", alt: "JobZenter learner" },
];

const HeroSection = () => {
  const [heroVisible, setHeroVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const revealIfInView = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        setHeroVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeroVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -2% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`hero-section hero-about ${heroVisible ? "hero-about--visible" : ""}`}
      aria-labelledby="about-hero-heading"
    >
      <div className="hero-about-bg" aria-hidden="true">
        <span className="hero-blob hero-blob--a" />
        <span className="hero-blob hero-blob--b" />
      </div>

      <div className="container position-relative hero-about-container">
        <div className="hero-about-main">
          <div className="hero-about-content">
            <h1 id="about-hero-heading" className="hero-about-heading">
              About <span className="hero-about-heading-accent">Us.</span>
            </h1>

            <p className="hero-about-lead">
              We don&apos;t just teach skills — we build confident, job-ready
              professionals that companies genuinely want to hire.
            </p>

            <ul className="hero-about-pills" aria-label="Highlights">
              {FEATURE_PILLS.map((text) => (
                <li key={text} className="hero-about-pill">
                  <span className="hero-pill-dot" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>

            <figure className="hero-about-quote-card">
              <span className="hero-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="hero-about-quote">
                Skills and confidence make the difference in competitive IT
                hiring. At Jobzenter in Pallikaranai, we focus on practical
                training, Career Lab support and placement assistance so you can
                prepare seriously for interviews — without misleading guarantees.
              </blockquote>
            </figure>
          </div>

          <div className="hero-visual-column">
            <div className="hero-about-media">
              <Image
                src="/aboutus/about-hero-workspace.png"
                alt="JobZenter workspace — Learn, Build, Get Hired"
                className="hero-about-media-img"
                width={900}
                height={720}
                priority
                sizes="(max-width: 991px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>

        <div
          className="hero-about-bottom-bar"
          role="group"
          aria-label="Impact and community"
        >
          <div className="hero-about-stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-icon" aria-hidden="true">
                  <BiIcon name={stat.icon} size={20} />
                </span>
                <div className="hero-stat-text">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-about-family">
            <p className="hero-about-family-title">New Family members</p>
            <div className="hero-about-avatars">
              {FAMILY_AVATARS.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={44}
                  height={44}
                  className="hero-about-avatar"
                />
              ))}
              <span className="hero-about-avatar-more" aria-label="296 more members">
                +296
              </span>
            </div>
          </div>

          <div className="hero-about-cta">
            <Link href="/reach-us" className="hero-about-join-btn">
              Join Now
              <span className="hero-about-join-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <p className="hero-about-cta-caption">
              Be part of a community that cares.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
