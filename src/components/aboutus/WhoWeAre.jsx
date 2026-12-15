"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./WhoWeAre.css";

const CapIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 10L12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" />
    <path d="M22 10v6" />
  </svg>
);

const ChartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 19V5" />
    <path d="M4 19h16" />
    <path d="M8 16v-4" />
    <path d="M12 16V8" />
    <path d="M16 16v-7" />
    <path d="M14 7l3-3 3 3" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

const cards = [
  {
    title: "Skill transformation",
    desc: "Training that prepares you for the real world.",
    href: "/courses",
    variant: "light",
    Icon: CapIcon,
  },
  {
    title: "Career growth",
    desc: "Clarity and support for your next big step.",
    href: "/career-lab/placement-preparation",
    variant: "mid",
    Icon: ChartIcon,
  },
  {
    title: "Industry exposure",
    desc: "Experience what companies actually expect.",
    href: "/our-students",
    variant: "dark",
    Icon: BriefcaseIcon,
  },
];

const WhoWeAre = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    cardRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 140);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(ref);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <section className="yw-wrapper">
      <div className="yw-dot-grid" aria-hidden="true" />

      <div className="yw-container">
        <div className="yw-intro">
          <div className="yw-intro-left">
            <h2 className="yw-title">
              Who <span className="yw-title-accent">We</span> Are
            </h2>
          </div>

          <div className="yw-intro-right">
            <p className="yw-text">
              Jobzenter is an IT training and career development institute in
              Pallikaranai, Chennai. We support students, freshers and
              professionals with industry-aligned skills and guided career support.
            </p>

            <p className="yw-text">
              Through expert mentorship and hands-on training, we help learners
              build confidence and step into the{" "}
              <strong>corporate world with purpose.</strong>
            </p>
          </div>
        </div>

        <div className="yw-cards">
          {cards.map((card, index) => {
            const { Icon } = card;
            return (
              <article
                key={card.title}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`yw-card yw-card--${card.variant} ${
                  visibleCards.includes(index) ? "card-visible" : "card-hidden"
                }`}
              >
                <div className="yw-card-icon">
                  <Icon />
                </div>

                <h3>{card.title}</h3>
                <p>{card.desc}</p>

                <Link href={card.href} className="yw-card-btn">
                  Explore More
                  <ArrowIcon />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
