"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import StudentReviews from "@/components/StudentReviews";
import "./our-students.css";

export default function OurStudentsPage() {
  return (
    <main>
      <section className="students-hero py-4 py-md-5">
        <div className="container">
          <div className="students-hero-panel">
            <div className="students-hero-left">
              <span className="students-hero-chip">Student Success</span>
              <h1>
                They came with
                <br />
                zero experience.
                <br />
                They left with <span>offers.</span>
              </h1>
              <p>
                Our students come from all backgrounds - freshers, career changers, and diploma holders.
                What unites them? They all found jobs through Jobzenter. These are their stories.
              </p>
              <div className="students-hero-actions">
                <Link href="#what-our-students-say" className="btn students-btn-primary rounded-pill">
                  Read All Stories
                </Link>
                <Link href="/reach-us" className="btn students-btn-outline rounded-pill">
                  Watch Testimonials
                </Link>
              </div>
              <div className="students-stats-row">
                <article className="students-mini-stat">
                  <strong>5,200+</strong>
                  <span>Successful Placements</span>
                </article>
                <article className="students-mini-stat">
                  <strong>92%</strong>
                  <span>Placement Success Rate</span>
                </article>
                <article className="students-mini-stat">
                  <strong>80+</strong>
                  <span>Hiring Companies</span>
                </article>
              </div>
            </div>

            <div className="students-hero-right">
              <div className="students-image-wrap">
                <Image
                  src="/interns.webp"
                  alt="Our student placement journey"
                  fill
                  sizes="(max-width: 991px) 100vw, 45vw"
                  className="students-hero-image"
                />
                <div className="students-image-badge students-image-badge--top">
                  <strong>Real Classroom</strong>
                  <span>Hands-on sessions every week</span>
                </div>
                <div className="students-image-badge students-image-badge--bottom">
                  <strong>Career Outcomes</strong>
                  <span>Interview to Offer support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StudentReviews />
    </main>
  );
}
