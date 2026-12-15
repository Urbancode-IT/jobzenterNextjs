"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./InterviewHero.css";
import { useRouter } from "next/navigation";

const Hero = () => {
  const router = useRouter();
  const descRef = useRef(null);
  const btnRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const [sweepActive, setSweepActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ih-animate');
          if (entry.target === headingRef.current) setSweepActive(true);
        }
      });
    }, { threshold: 0.2 });

    if (descRef.current) observer.observe(descRef.current);
    if (btnRef.current) observer.observe(btnRef.current);
    if (cardRef.current) observer.observe(cardRef.current);
    if (headingRef.current) observer.observe(headingRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero d-flex flex-column align-items-center justify-content-center text-center">
      <div className="container">
        <h1 ref={headingRef} className={`hero-title-main ${sweepActive ? "title-sweep-benefits" : ""}`}>Interview Preparation</h1>
        <p ref={descRef} className="hero-text ih-fade-in" style={{ transitionDelay: '0.2s' }}>
          Practise HR, technical and coding interview patterns with structured guidance from Jobzenter Career Lab in Pallikaranai. Confirm eligibility and session details when you enquire.
        </p>

        <div ref={btnRef} className="d-flex justify-content-center gap-3 mt-4 ih-slide-up" style={{ transitionDelay: '0.4s' }}>
          <button
            type="button"
            className="btn btn-register"
            onClick={() => {
              const el = document.getElementById("interview-register");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              } else {
                router.push('/career-lab');
              }
            }}
          >
            Register
          </button>
        </div>

        <div ref={cardRef} className="program-card mt-5 ih-slide-up" style={{ transitionDelay: '0.6s' }}>
          <div className="program-text text-start">
            <h3 className="program-title">Interview Prepartion</h3>
            <p className="program-desc">
            Practice real interviews with expert guidance to boost your
             <br/>confidence and performance.
            </p>
            <button className="btn btn-enroll" onClick={() => router.push('/career-lab/mock-interviews')}>Mock Interview</button>
          </div>

          <div className="program-img">
            <Image
              src="/Mockinterviews/interview.webp"
              alt="Java Program Illustration"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 991px) 90vw, 420px"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
