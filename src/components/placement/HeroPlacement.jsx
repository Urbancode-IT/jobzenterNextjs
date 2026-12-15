'use client';
import React, { useEffect, useRef, useState } from "react";
import "./HeroPlacement.css";

const HeroPlacement = ({
  title = "Placement Assistance in Chennai",
  description = "Jobzenter helps trained candidates prepare for hiring processes through resume support, interview readiness and referral pathways where available. We support job seekers; employers make final hiring decisions.",
}) => {
  const descRef = useRef(null);
  const btnRef = useRef(null);
  const headingRef = useRef(null);
  const [sweepActive, setSweepActive] = useState(false);

  const scrollToRegister = () => {
    document
      .getElementById("placement-register")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ph-animate');
          if (entry.target === headingRef.current) setSweepActive(true);
        }
      });
    }, { threshold: 0.2 });

    if (descRef.current) observer.observe(descRef.current);
    if (btnRef.current) observer.observe(btnRef.current);
    if (headingRef.current) observer.observe(headingRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="placement-hero-bg d-flex align-items-center">
      <div className="container text-center">

        <h1 ref={headingRef} className={`placement-hero-heading ${sweepActive ? "title-sweep" : ""}`}>
          {title}
        </h1>

        <p
          ref={descRef}
          className="placement-hero-desc mx-auto ph-fade-in"
          style={{ transitionDelay: '0.2s' }}
        >
          {description}
        </p>

        <button
          type="button"
          ref={btnRef}
          className="placement-hero-register-btn mx-auto d-block ph-slide-up"
          style={{ transitionDelay: '0.4s' }}
          onClick={scrollToRegister}
        >
          Register
        </button>

      </div>
    </section>
  );
};

export default HeroPlacement;