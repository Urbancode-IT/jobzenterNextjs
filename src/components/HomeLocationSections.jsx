import Link from "next/link";
import { getHomeLocationConfig } from "@/lib/seo/homeLocations";
import "./HomeLocationSections.css";

/**
 * Server-rendered, location-aware home sections.
 * Every link points to an existing Career Lab page.
 */

const CAREER_LAB_LINKS = [
  {
    href: "/career-lab/interview-preparation",
    title: "Interview Preparation",
    text: "Structured practice for technical and HR rounds, so you know what to expect before you apply.",
  },
  {
    href: "/career-lab/mock-interviews",
    title: "Mock Interviews",
    text: "Practise answering under realistic interview conditions and use the feedback to improve.",
  },
  {
    href: "/career-lab/resume-building",
    title: "Resume Building",
    text: "Present your skills and projects clearly with resume and profile guidance.",
  },
  {
    href: "/career-lab/placement-preparation",
    title: "Placement Preparation",
    text: "Aptitude, communication and readiness checks that support your placement assistance journey.",
  },
];

export function HomeIntro({ location = "chennai" }) {
  const { intro } = getHomeLocationConfig(location);
  if (!intro) return null;

  return (
    <section className="hls-section hls-intro" aria-labelledby={`hls-intro-${location}`}>
      <div className="container">
        <div className="hls-intro-card">
          <h2 id={`hls-intro-${location}`} className="hls-title">
            {intro.heading}
          </h2>
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="hls-text">
              {paragraph}
            </p>
          ))}
          <ul className="hls-chips">
            {intro.highlights.map((item) => (
              <li key={item} className="hls-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function HomeInterviewPrep({ location = "chennai" }) {
  const { interview } = getHomeLocationConfig(location);
  return (
    <section
      className="hls-section hls-interview"
      aria-labelledby={`hls-interview-${location}`}
    >
      <div className="container">
        <h2 id={`hls-interview-${location}`} className="hls-title hls-title--center">
          {interview.heading}
        </h2>
        <p className="hls-lead">{interview.lead}</p>

        <div className="hls-career-grid">
          {CAREER_LAB_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hls-career-card">
              <h3 className="hls-career-title">{item.title}</h3>
              <p className="hls-career-text">{item.text}</p>
              <span className="hls-career-more" aria-hidden="true">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
