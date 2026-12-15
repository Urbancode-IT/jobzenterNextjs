"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import BiIcon from "@/components/common/BiIcon";
import "./WhyChooseUs.css";

const whyChooseData = [
  {
    title: "Industry-Aligned Training",
    text: "Designed based on current industry standards with a focus on real-time projects and in-demand technologies, ensuring candidates gain practical, job-ready skills for real-world environments.",
    icon: "briefcase",
    point: "Job-ready curriculum",
  },
  {
    title: "Expert Trainers & Mentors",
    text: "Led by experienced professionals providing mentorship, technical guidance, and feedback. This helps candidates align their skills with industry expectations and improve practical expertise.",
    icon: "person-badge",
    point: "Industry mentors",
  },
  {
    title: "Dedicated Placement Support",
    text: "Offers structured placement support including resume building, interview preparation, and job assistance, ensuring candidates are ready to meet hiring requirements and secure opportunities.",
    icon: "building-check",
    point: "Until you get hired",
  },
  {
    title: "Hands-On Projects & Assessments",
    text: "Work on real-world assignments and periodic evaluations that strengthen problem-solving, build a credible portfolio, and prepare you for technical discussions in real hiring scenarios.",
    icon: "code-slash",
    point: "Portfolio-ready work",
  },
  {
    title: "Flexible Learning Options",
    text: "Learn in the format that suits you—online, offline, or blended—so students, freshers, and working professionals can upskill without compromising on schedules or quality.",
    icon: "laptop",
    point: "Online & classroom",
  },
  {
    title: "Interview & HR Readiness",
    text: "Targeted coaching for aptitude, communication, and mock technical and HR rounds so you walk into interviews with clarity, confidence, and a clear understanding of what recruiters expect.",
    icon: "chat-square-text",
    point: "Mock interviews",
  },
  {
    title: "Strong Hiring & Industry Network",
    text: "Benefit from a placement ecosystem connected to employers and roles across domains, with support that aligns your profile with the right opportunities as you progress.",
    icon: "diagram-3",
    point: "Employer network",
  },
  {
    title: "Personal Mentorship & Follow-Through",
    text: "Every learner gets guided support beyond the classroom—doubt resolution, career direction, and consistent follow-up until you are equipped to achieve meaningful career breakthroughs.",
    icon: "person-hearts",
    point: "1:1 guidance",
  },
  {
    title: "Career Roadmap & Role Guidance",
    text: "Map the right job roles to your background, fix skill gaps early, and focus your projects and interview prep on what employers actually hire for—so every week of training moves you closer to a real offer.",
    icon: "graph-up",
    point: "Clear career path",
  },
];

const provideData = [
  { icon: "journal-bookmark", text: "Job-Ready Curriculum built by Industry Experts" },
  { icon: "layers", text: "Hands-on Real-Time Projects & Assessments" },
  { icon: "chat-square-text", text: "Interview-Focused Training & Mock HR/Technical Rounds" },
  { icon: "building-check", text: "Dedicated Placement Cell with Strong Hiring Network" },
  { icon: "person-hearts", text: "Personal Mentorship for Every Learner" },
  { icon: "pc-display", text: "Flexible Learning Options – Online & Classroom" },
  { icon: "graph-up", text: "Affordable Training with High Value Outcomes" },
  { icon: "lightning-charge", text: "Continuous Skill Development + Soft Skills Training" },
];

/* Order + content exactly as in the reference screenshots.
   The carousel slides one card at a time and wraps around, so the
   sequence seen across the screenshots is:
   1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → back to 1. */
const whyHomeCards = [
  {
    title: "Personalized Mentorship & Support",
    text: "Guided support so you know what to practise next — from fundamentals to interview rounds.",
    img: "/landing/why-mentorship.jpg",
  },
  {
    title: "Career & Interview Preparation",
    text: "Build a stronger profile with resume guidance plus mock HR and technical interview practice for real hiring processes.",
    img: "/landing/why-career-preparation.jpg",
  },
  {
    title: "Mock HR & Technical Interviews",
    text: "Practise interview situations with structured mock HR and technical rounds to improve clarity and confidence.",
    img: "/landing/why-mock-interviews.png",
  },
  {
    title: "Placement Support & Industry Readiness",
    text: "Structured placement assistance with resume guidance, interview prep and job referrals. Outcomes depend on skills, effort and hiring market conditions.",
    img: "/landing/why-placement-support.png",
  },
  {
    title: "Resume & Profile Optimization",
    text: "Resume and profile guidance designed to highlight relevant skills so recruiters can assess your fit more clearly.",
    img: "/landing/why-resume-ats.png",
  },
  {
    // Image: trainer with a small group at the table.
    title: "Small Batch Learning",
    text: "Learn in small batches with more personalized attention, better interaction, and greater opportunities to connect with trainers.",
    img: "/landing/why-industry-training.png",
  },
  {
    // Image: mentor leaning over the table, clearing doubts.
    title: "Quick Doubt Resolution",
    text: "Get your doubts resolved quickly and effectively through regular support, helping you maintain continuous learning progress.",
    img: "/landing/why-hands-on-projects.png",
  },
  {
    title: "Live Interactive Learning",
    text: "Live mentor-led classes with real-time doubt clearing and project practice. Confirm current batch format when you enquire.",
    img: "/landing/why-live-learning.png",
  },
];

const WhyChooseUs = ({ showWhyChoose = true, showProvide = true, variant, homeLead }) => {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleProvide, setVisibleProvide] = useState([]);
  const [visibleTitles, setVisibleTitles] = useState([]);

  const provideRefs = useRef([]);
  const titleRefs = useRef([]);
  const active = whyChooseData[activeIndex];

  // Home (landing) variant — card carousel as in the reference image.
  const [whyPage, setWhyPage] = useState(0);
  const [whyPerPage, setWhyPerPage] = useState(4);
  const homeTitleRef = useRef(null);
  const [homeTitleVisible, setHomeTitleVisible] = useState(false);
  useEffect(() => {
    const onResize = () => {
      const w = typeof window !== "undefined" ? window.innerWidth : 1200;
      setWhyPerPage(w < 768 ? 1 : w < 1200 ? 2 : 4);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    if (variant !== "home" || !homeTitleRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHomeTitleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(homeTitleRef.current);
    return () => observer.disconnect();
  }, [variant]);
  /* Slide one card at a time (not one page at a time) and wrap around:
     e.g. … → Resume → Small Batch → Quick Doubt → 100% Live → Personalized → … */
  const whyTotalPages = whyHomeCards.length;
  const whyVisible = Array.from(
    { length: Math.min(whyPerPage, whyHomeCards.length) },
    (_, i) => whyHomeCards[(whyPage + i) % whyHomeCards.length]
  );

  if (variant === "home") {
    return (
      <section className="why-home-section">
        <div className="container">
          <div className="why-home-shell">
            <h2
              ref={homeTitleRef}
              className={`why-home-title ${homeTitleVisible ? "title-sweep" : ""}`}
            >
              Why Choose Us
            </h2>
            <p className="why-home-lead">
              {homeLead || "What learners get with Jobzenter: guided practice, interview preparation and career support, with honest expectations about outcomes."}
            </p>
            <div className="why-home-grid">
              {whyVisible.map((card, index) => (
                <article
                  key={card.title}
                  className={`why-home-card ${index === 0 ? "why-home-card--featured" : ""}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.img} alt={card.title} className="why-home-card-img" loading="lazy" />
                  <div className="why-home-card-overlay">
                    <h3 className="why-home-card-title">{card.title}</h3>
                    <p className="why-home-card-text">{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="why-home-controls">
              <button
                type="button"
                className="why-home-arrow"
                aria-label="Previous"
                onClick={() => setWhyPage((p) => (p === 0 ? whyTotalPages - 1 : p - 1))}
              >
                <BiIcon name="chevron-left" aria-hidden />
              </button>
              <div className="why-home-dots">
                {Array.from({ length: whyTotalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show ${whyHomeCards[i].title}`}
                    className={`why-home-dot ${i === whyPage ? "is-active" : ""}`}
                    onClick={() => setWhyPage(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="why-home-arrow"
                aria-label="Next"
                onClick={() => setWhyPage((p) => (p + 1) % whyTotalPages)}
              >
                <BiIcon name="chevron-right" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  useEffect(() => {
    const observers = [];
    provideRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisibleProvide((prev) => [...prev, index]), index * 150);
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

  useEffect(() => {
    const observers = [];
    titleRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisibleTitles((prev) => [...prev, index]), 100);
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(ref);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <section className="py-5 why-choose-section">
      <div className="container">
        {showWhyChoose && (
          <>
            <h2
              ref={(el) => (titleRefs.current[0] = el)}
              className={`section-title section-title--compact ${visibleTitles.includes(0) ? "title-sweep-benefits" : ""}`}
            >
              Why Choose Us
            </h2>

            <p className="why-choose-lead">
              Pick a reason on the left — see exactly how Jobzenter helps you move from learning to hiring.
            </p>

            <div className="why-focus">
              <div className="why-focus-tabs" role="tablist" aria-label="Reasons to choose Jobzenter">
                {whyChooseData.map((item, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      id={`why-tab-${index}`}
                      aria-selected={isActive}
                      aria-controls="why-panel"
                      tabIndex={isActive ? 0 : -1}
                      className={`why-focus-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => {
                        if (!reduceMotion) setActiveIndex(index);
                      }}
                      onFocus={() => setActiveIndex(index)}
                    >
                      <span className="why-focus-tab__index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="why-focus-tab__label">{item.title}</span>
                      <BiIcon name="chevron-right" className="why-focus-tab__chevron" aria-hidden />
                    </button>
                  );
                })}
              </div>

              <div
                className="why-focus-panel"
                role="tabpanel"
                id="why-panel"
                aria-labelledby={`why-tab-${activeIndex}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.title}
                    className="why-focus-panel__inner"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <div className="why-focus-panel__icon" aria-hidden="true">
                      <BiIcon name={active.icon} />
                    </div>
                    <p className="why-focus-panel__eyebrow">{active.point}</p>
                    <h3 className="why-focus-panel__title">{active.title}</h3>
                    <p className="why-focus-panel__text">{active.text}</p>
                    <div className="why-focus-panel__meta">
                      <span>
                        {activeIndex + 1} of {whyChooseData.length}
                      </span>
                      <div className="why-focus-panel__nav">
                        <button
                          type="button"
                          className="why-focus-nav-btn"
                          aria-label="Previous reason"
                          onClick={() =>
                            setActiveIndex((prev) =>
                              prev === 0 ? whyChooseData.length - 1 : prev - 1
                            )
                          }
                        >
                          <BiIcon name="chevron-left" aria-hidden />
                        </button>
                        <button
                          type="button"
                          className="why-focus-nav-btn"
                          aria-label="Next reason"
                          onClick={() =>
                            setActiveIndex((prev) => (prev + 1) % whyChooseData.length)
                          }
                        >
                          <BiIcon name="chevron-right" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </>
        )}

        {showProvide && (
          <div className="section-gap provide-section-outer">
            <div className="provide-section-header text-center">
              <h2
                ref={(el) => (titleRefs.current[1] = el)}
                className={`provide-title provide-title-in-section ${visibleTitles.includes(1) ? "title-sweep-benefits" : ""}`}
              >
                What We Provide
              </h2>
              <p className="provide-section-lead">
                Everything in one place—curriculum, practice, interviews, placements, and ongoing growth—so you move from learning to hiring with clarity.
              </p>
            </div>

            <div className="provide-shell">
              <div className="provide-bento">
                {provideData.map((item, index) => (
                  <div
                    key={index}
                    ref={(el) => (provideRefs.current[index] = el)}
                    className={`provide-tile ${visibleProvide.includes(index) ? "provide-visible" : "provide-hidden"}`}
                  >
                    <div className="provide-tile-icon" aria-hidden="true">
                      <BiIcon name={item.icon} />
                    </div>
                    <p className="provide-tile-label">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WhyChooseUs;
