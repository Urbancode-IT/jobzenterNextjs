"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import './Questions.css';

const PAGE_SIZE = 4;

const Questions = ({ data }) => {
    const [activeIndex, setActiveIndex] = useState(null);
    const [page, setPage] = useState(0);
    const [imgVisible, setImgVisible] = useState(false);
    const [titleVisible, setTitleVisible] = useState(false);

    const imgRef = useRef(null);
    const titleRef = useRef(null);

    const defaultFaqData = [
        {
            question: "What does Jobzenter offer?",
            answer: "Jobzenter in Pallikaranai, Chennai offers IT training across Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX, CRM and related programmes, plus Career Lab and placement assistance."
        },
        {
            question: "Which development courses are available?",
            answer: "Programmes include Java Full Stack, MERN, MEAN, Python Full Stack, .NET, React, Next.js, Angular and related tracks. Open a course page for details, then enquire for batches."
        },
        {
            question: "Do you offer software testing courses?",
            answer: "Yes — including Selenium, Playwright, Java for test automation and TypeScript. Training focuses on practical labs and interview readiness."
        },
        {
            question: "Where is Jobzenter located?",
            answer: "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100. Call +91 90577 70577 or use Reach Us."
        },
        {
            question: "Is placement guaranteed?",
            answer: "No. We provide placement assistance — resume guidance, interview preparation and referrals when available. Hiring decisions stay with employers."
        },
    ];

    const displayData = Array.isArray(data) && data.length > 0 ? data : defaultFaqData;

    const totalPages = Math.max(1, Math.ceil(displayData.length / PAGE_SIZE));
    const goToPage = (next) => {
        if (next < 0 || next >= totalPages) return;
        setPage(next);
        setActiveIndex(null);
    };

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

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="questions-outer-wrapper">
            <h2
                ref={titleRef}
                className={`faq-title ${titleVisible ? "title-sweep" : ""}`}
            >
                Frequently asked questions
            </h2>
            <div className="questions-container">
                <div className="questions-image-section">
                    <div className="img-circle-wrapper" ref={imgRef}>
                        <Image
                            src="/faq_illustration..webp"
                            alt="FAQ Illustration"
                            width={401}
                            height={557}
                            sizes="(max-width: 991px) 80vw, 401px"
                            loading="lazy"
                            className={imgVisible ? 'img-visible' : 'img-hidden'}
                        />
                    </div>
                </div>

                <div className="questions-list-panel">
                    <div className="questions-accordion-section">
                        {displayData.map((item, index) => {
                            const onPage = Math.floor(index / PAGE_SIZE) === page;
                            return (
                                <div
                                    key={index}
                                    hidden={!onPage}
                                    style={onPage ? undefined : { display: "none" }}
                                    className={`accordion-item ${activeIndex === index ? 'active' : ''} box-visible`}
                                    onClick={() => toggleAccordion(index)}
                                >
                                    <div className="accordion-header">
                                        <span className="accordion-question">{item.question}</span>
                                        <span className="accordion-icon">
                                            {activeIndex === index ? '−' : '+'}
                                        </span>
                                    </div>
                                    <div className="accordion-content">
                                        <p className="accordion-answer">{item.answer}</p>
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
};

export default Questions;
