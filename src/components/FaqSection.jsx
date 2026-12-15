'use client';
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import "./FaqSection.css";

const QA = [
  {
    q: "What does Jobzenter offer in Chennai?",
    a: "Jobzenter in Pallikaranai offers IT training across Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX and related programmes, plus Career Lab (resume, interview, mock interviews) and placement assistance.",
  },
  {
    q: "Who are the courses for?",
    a: "Fresh graduates, job seekers, career switchers and working professionals who want practical, mentor-led IT skills. Confirm eligibility for a specific course when you enquire.",
  },
  {
    q: "Do you guarantee a job or salary?",
    a: "No. We provide training and placement assistance. Hiring decisions stay with employers and depend on your skills, preparation and market demand.",
  },
  {
    q: "Where is Jobzenter located?",
    a: "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100. Call +91 90577 70577 or use Reach Us.",
  },
  {
    q: "How do I start?",
    a: "Explore Courses, open a programme page, then Enquire or request a brochure — our team responds with batch and counselling details.",
  },
  {
    q: "Is Career Lab separate from courses?",
    a: "Career Lab supports interview prep, resume building and placement readiness. Many learners use it alongside a training programme.",
  },
];

const PAGE_SIZE = 4;

export default function FaqSection({ items = QA, lead = "" }) {
  const faqList = Array.isArray(items) && items.length > 0 ? items : QA;
  const [open, setOpen] = useState(null);
  const [page, setPage] = useState(0);
  const [imgVisible, setImgVisible] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);

  const totalPages = Math.max(1, Math.ceil(faqList.length / PAGE_SIZE));
  const goToPage = (next) => {
    if (next < 0 || next >= totalPages) return;
    setPage(next);
    setOpen(null);
  };

  const imgRef = useRef(null);
  const titleRef = useRef(null);

  /* ── Image scroll observer ── */
  useEffect(() => {
    if (!imgRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImgVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  /* ── Title scroll observer ── */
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
    <section className="faq-section position-relative d-flex flex-column align-items-center">
      <h2
        ref={titleRef}
        className={`faq-title text-center ${titleVisible ? "title-sweep" : ""}`}
      >
        Frequently asked questions
      </h2>
      {lead ? <p className="faq-lead">{lead}</p> : null}

      <div className="faq-row">
        <div className="faq-side">
          <div className="questions-image-section">
            <div className="img-circle-wrapper" ref={imgRef}>
              <Image
                src="/faq_illustration..webp"
                alt="FAQ Illustration"
                width={401}
                height={557}
                loading="lazy"
                className={imgVisible ? "img-visible" : "img-hidden"}
              />
            </div>
          </div>
        </div>

        <div className="faq-list-panel">
          <div className="faq-list">
            {faqList.map((item, index) => {
              const active = open === index;
              const onPage = Math.floor(index / PAGE_SIZE) === page;
              return (
                <div
                  key={index}
                  hidden={!onPage}
                  style={onPage ? undefined : { display: "none" }}
                  className={`faq-card bg-white ${active ? "active" : ""}`}
                  onClick={() => setOpen(active ? null : index)}
                >
                  <div className="faq-toggle">
                    <span className="faq-question">{item.q}</span>
                    <span className="faq-toggle-icon">
                      {active ? "−" : "+"}
                    </span>
                  </div>

                  <div className={`faq-answer ${active ? "show" : ""}`}>
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="faq-carousel-nav" aria-label="FAQ pagination">
              <button type="button" className="faq-nav-btn" onClick={() => goToPage(page - 1)} disabled={page === 0} aria-label="Previous FAQ questions">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="faq-nav-btn" onClick={() => goToPage(page + 1)} disabled={page === totalPages - 1} aria-label="Next FAQ questions">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
