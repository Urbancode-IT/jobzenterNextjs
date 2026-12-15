'use client';
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import "./StudentReviewsCarousel.css";

/* Add a new student here — initials and the carousel pages are
   generated automatically, so the arrows will scroll to them too. */
const reviews = [
  {
    name: "Senthil Kumar",
    role: "Backend Developer",
    text: "I recently completed the Full Stack Development program at jobzenter, and I can confidently say it was one of the best decisions I've made for my career. The curriculum was well-structured, covering both front-end and back-end technologies like HTML, CSS, JavaScript, React, Node.js, MongoDB,...",
    rating: "4.5/5",
  },
  {
    name: "Fernandes Robert",
    role: "QA Engineer",
    text: "Best For Playwright automation Training , the trainers are very friendly and well knowledged , To get placed in Top companies Must Join in this Institute !!",
    rating: "4.0/5",
  },
  {
    name: "Lavanya U",
    role: "Data Analyst",
    text: "Nice Environment And Peoples to upskill your knowledge, I took Full stack Development course and it was a wonderful experience for me",
    rating: "4.3/5",
  },
  {
    name: "Deepika D",
    role: "React Native",
    text: "The classroom vibes were super positive. Everyone was serious about learning but still friendly. What impressed me most was the placement assistance. The team constantly shared job updates, arranged mock interviews, and helped me tailor my resume. Highly recommend for career changers!",
    rating: "4.2/5",
  },
  {
    name: "Mohamed Haleelulla",
    role: "Fullstack Developer",
    text: "What impressed me most was the placement assistance. The team constantly shared job updates, arranged mock interviews, and helped me tailor my resume. Highly recommend for career changers! ",
    rating: "4.4/5",
  },
  {
    name: "Jack",
    role: "Frontend Developer",
    text: "I had an excellent experience with this institute for Full Stack Development. The curriculum is comprehensive, covering everything from front end to back-end technologies, and the instructors are highly knowledgeable and supportive. The hands on projects and real-world examples helped me build practical skills, and the mentorship throughout the course was top-notch. I feel confident in my abilities now and ready to take on real projects. Highly recommend for anyone serious about becoming a full stack developer!",
    rating: "4.6/5",
  },
];

const getInitials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const StudentReviews = ({
  eyebrow = "",
  title = "What our students say",
  subtitle = "Hear directly from our students about their journey, learning experience, and success with us.",
  variant = "home", // "home" | "courses"
} = {}) => {
  const viewportRef = useRef(null);
  const titleRef = useRef(null);

  const [cardsPerView, setCardsPerView] = useState(3);
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [index, setIndex] = useState(3); // will be reset after mount
  const [titleVisible, setTitleVisible] = useState(false);
  const [layout, setLayout] = useState({
    cardWidthPx: 0,
    gapPx: 28,
    slideStepPx: 0,
  });

  const getCardsPerView = useCallback((w) => {
    if (w < 640) return 1; // mobile
    if (w < 1024) return 2; // tablet
    return 3; // desktop — 3 cards per line
  }, []);

  useEffect(() => {
    const update = () => setCardsPerView(getCardsPerView(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [getCardsPerView]);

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

  const safeCardsPerView = useMemo(() => {
    return Math.max(1, Math.min(cardsPerView, reviews.length));
  }, [cardsPerView]);

  const gapPx = useMemo(() => {
    if (safeCardsPerView === 3) return 28;
    if (safeCardsPerView === 2) return 20;
    return 16;
  }, [safeCardsPerView]);

  const extendedSlides = useMemo(() => {
    const n = reviews.length;
    const k = safeCardsPerView;
    const prepend = reviews.slice(n - k);
    const append = reviews.slice(0, k);
    return [...prepend, ...reviews, ...append];
  }, [safeCardsPerView]);

  // Reset index when breakpoint changes so the viewport stays aligned.
  useEffect(() => {
    const start = safeCardsPerView;
    setTransitionEnabled(true);
    setIsAnimating(false);
    setIndex(start);
  }, [safeCardsPerView]);

  // Measure viewport width to compute exact pixel-based slide step.
  useEffect(() => {
    const measure = () => {
      const el = viewportRef.current;
      if (!el) return;

      // clientWidth includes the viewport padding that leaves room
      // for the initials circles overlapping the top of the cards.
      const viewportStyle = window.getComputedStyle(el);
      const viewportWidth =
        el.clientWidth -
        (parseFloat(viewportStyle.paddingLeft) || 0) -
        (parseFloat(viewportStyle.paddingRight) || 0);
      const k = safeCardsPerView;

      const totalGap = gapPx * (k - 1);
      const cardWidthPx = k > 0 ? Math.max(0, (viewportWidth - totalGap) / k) : 0;
      const slideStepPx = cardWidthPx + gapPx;

      setLayout({
        cardWidthPx,
        gapPx,
        slideStepPx,
      });
    };

    measure();

    const handleResize = () => measure();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [gapPx, safeCardsPerView]);

  const goTo = useCallback(
    (nextIndex) => {
      if (isAnimating) return;
      if (layout.slideStepPx <= 0) return;

      setIsAnimating(true);
      setTransitionEnabled(true);
      setIndex(nextIndex);
      window.setTimeout(() => setIsAnimating(false), 520);
    },
    [isAnimating, layout.slideStepPx]
  );

  const goNext = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);

  const onTransitionEnd = useCallback(() => {
    const n = reviews.length;
    const k = safeCardsPerView;
    const minRealIndex = k;
    const maxRealIndex = k + n - 1;

    // When we land in a cloned region, jump back to the corresponding real index
    // without a transition (so it feels infinite).
    if (index < minRealIndex) {
      setTransitionEnabled(false);
      setIndex(index + n);
    } else if (index > maxRealIndex) {
      setTransitionEnabled(false);
      setIndex(index - n);
    }
  }, [index, safeCardsPerView]);

  useEffect(() => {
    if (transitionEnabled) return;
    // Re-enable transitions on the next frame after we jump.
    const id = window.requestAnimationFrame(() => setTransitionEnabled(true));
    return () => window.cancelAnimationFrame(id);
  }, [transitionEnabled, index]);

  const translateX = -(index * layout.slideStepPx);
  const trackStyle = {
    transform: `translateX(${translateX}px)`,
    transition: transitionEnabled ? "transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "none",
    gap: `${layout.gapPx}px`,
  };

  const cardBaseStyle = {
    width: layout.cardWidthPx ? `${layout.cardWidthPx}px` : "100%",
    flex: layout.cardWidthPx ? `0 0 ${layout.cardWidthPx}px` : "0 0 auto",
  };

  const sectionClassName = [
    "student-reviews-section",
    variant === "courses" ? "student-reviews-section--courses" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={variant === "courses" ? "courses-student-perspectives" : "what-our-students-say"}
      className={sectionClassName}
    >
      <div className="student-reviews-container">
        <header
          className={`student-reviews-header ${
            variant === "courses" ? "student-reviews-header--split" : ""
          }`}
        >
          <div className="student-reviews-heading-block">
            {eyebrow ? <p className="student-reviews-eyebrow">{eyebrow}</p> : null}
            <h2
              ref={titleRef}
              className={`student-reviews-title ${titleVisible ? "title-sweep" : ""}`}
            >
              {variant === "courses" && title.includes("personal") ? (
                <>
                  {title.replace(/\s*personal\.?\s*$/i, "").trim()}{" "}
                  <span className="accent">personal.</span>
                </>
              ) : (
                title
              )}
            </h2>
          </div>
          {subtitle ? (
            <p className="student-reviews-subtitle">{subtitle}</p>
          ) : null}
        </header>

        <div className="student-reviews-carousel-wrap">
          <button
            type="button"
            className="student-reviews-nav student-reviews-nav--prev"
            onClick={goPrev}
            aria-label="Show previous testimonials"
            disabled={isAnimating}
          >
            <IoChevronBack />
          </button>

          <div ref={viewportRef} className="student-reviews-viewport" aria-label="Testimonials carousel">
            <div className="student-reviews-track" style={trackStyle} onTransitionEnd={onTransitionEnd}>
              {extendedSlides.map((review, i) => (
                <article key={`${review.name}-${i}`} className="student-review-card" style={cardBaseStyle}>
                  {/* Stepped card silhouette from the reference design:
                      narrow top tier, concave step, full-width bottom tier */}
                  <svg
                    className="student-review-shape"
                    viewBox="0 0 300 305"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M 26 2 H 164 A 34 34 0 0 1 198 36 V 76 A 26 26 0 0 0 224 102 H 274 A 26 26 0 0 1 300 128 V 277 A 28 28 0 0 1 272 303 H 28 A 28 28 0 0 1 2 277 V 28 A 26 26 0 0 1 26 2 Z"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <div className="student-review-initials" aria-hidden="true">
                    {getInitials(review.name)}
                  </div>

                  <header className="student-review-head">
                    <p className="student-review-name">{review.name}</p>
                    <p className="student-review-role">{review.role}</p>
                  </header>

                  <p className="student-review-text">{review.text}</p>

                  <p className="student-review-rating">
                    <FaStar aria-hidden="true" />
                    <span>{review.rating}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="student-reviews-nav student-reviews-nav--next"
            onClick={goNext}
            aria-label="Show next testimonials"
            disabled={isAnimating}
          >
            <IoChevronForward />
          </button>
        </div>
      </div>
    </section>
  );
};

export default StudentReviews;