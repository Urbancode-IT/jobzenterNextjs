'use client';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./Carousal.css";

/*
  Add a new company here and it will automatically join the marquee.
  cardClass cycles through the same 3 home-page card styles:
  placement-company-card--tcs / --zoho / --infosys
*/
const companies = [
  {
    id: 1,
    name: "TCS",
    logo: "/mncs/tcs.webp",
    cardClass: "placement-company-card--tcs",
    title: "Build Your Future with TCS",
    text: "Develop programming, problem-solving, and communication skills to prepare for career opportunities at TCS.",
  },
  {
    id: 2,
    name: "Zoho",
    logo: "/mncs/zoho.webp",
    cardClass: "placement-company-card--zoho",
    title: "Innovate and Grow with Zoho",
    text: "Strengthen your coding, logical thinking, and technical skills to prepare for opportunities at Zoho.",
  },
  {
    id: 3,
    name: "Infosys",
    logo: "/mncs/infosys.webp",
    cardClass: "placement-company-card--infosys",
    title: "Shape Your Career with Infosys",
    text: "Build a strong foundation in programming, aptitude, and interview preparation for a competitive IT career.",
  },
  {
    id: 4,
    name: "Amazon",
    logo: "/mncs/amazon.webp",
    cardClass: "placement-company-card--tcs",
    title: "Build and Scale with Amazon",
    text: "Master data structures, problem-solving, and system thinking to prepare for career opportunities at Amazon.",
  },
  {
    id: 5,
    name: "Microsoft",
    logo: "/mncs/microsoft.webp",
    cardClass: "placement-company-card--zoho",
    title: "Create Impact with Microsoft",
    text: "Build strong coding, design, and cloud fundamentals to prepare for opportunities at Microsoft.",
  },
  {
    id: 6,
    name: "IBM",
    logo: "/mncs/ibm.webp",
    cardClass: "placement-company-card--infosys",
    title: "Explore Innovation with IBM",
    text: "Learn enterprise technologies, cloud, and problem-solving skills to prepare for a career at IBM.",
  },
  {
    id: 7,
    name: "Deloitte",
    logo: "/mncs/deloitte.webp",
    cardClass: "placement-company-card--tcs",
    title: "Grow Professionally with Deloitte",
    text: "Develop technical, analytical, and communication skills to prepare for opportunities at Deloitte.",
  },
  {
    id: 8,
    name: "Capgemini",
    logo: "/mncs/capgemini.webp",
    cardClass: "placement-company-card--zoho",
    title: "Start Your Journey with Capgemini",
    text: "Strengthen programming, aptitude, and teamwork skills to prepare for a career at Capgemini.",
  },
  {
    id: 9,
    name: "HCLTech",
    logo: "/mncs/hcl.webp",
    cardClass: "placement-company-card--infosys",
    title: "Build Your Career with HCLTech",
    text: "Gain hands-on skills in software development and IT services to prepare for opportunities at HCLTech.",
  },
  {
    id: 10,
    name: "Cisco",
    logo: "/mncs/cisco.webp",
    cardClass: "placement-company-card--tcs",
    title: "Connect the Future with Cisco",
    text: "Master networking, security, and programming basics to prepare for career opportunities at Cisco.",
  },
  {
    id: 11,
    name: "Oracle",
    logo: "/mncs/oracle.webp",
    cardClass: "placement-company-card--zoho",
    title: "Advance Your Career with Oracle",
    text: "Build database, Java, and cloud skills to prepare for opportunities at Oracle.",
  },
  {
    id: 12,
    name: "PayPal",
    logo: "/mncs/paypal.webp",
    cardClass: "placement-company-card--infosys",
    title: "Build Trusted Products with PayPal",
    text: "Strengthen coding, data, and product-thinking skills to prepare for a career at PayPal.",
  },
  {
    id: 13,
    name: "Freshworks",
    logo: "/mncs/freshworks.webp",
    cardClass: "placement-company-card--tcs",
    title: "Create and Grow with Freshworks",
    text: "Develop modern web development and problem-solving skills to prepare for opportunities at Freshworks.",
  },
  {
    id: 14,
    name: "GitHub",
    logo: "/mncs/github.webp",
    cardClass: "placement-company-card--zoho",
    title: "Build in the Open with GitHub",
    text: "Master Git, collaboration, and modern development workflows to prepare for opportunities at GitHub.",
  },
];

/* Copies of the full set rendered in one track.
   4 copies = translateX(-25%) loops back seamlessly to the start,
   no matter how many companies are added to the list above. */
const TRACK_COPIES = 4;
/* Slow speed: seconds taken to pass one card. Total duration scales
   automatically with the number of companies. */
const SECONDS_PER_CARD = 5;

const Carousel = () => {
  const [titleVisible, setTitleVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const titleRef = useRef(null);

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

  const scrollingCompanies = Array.from(
    { length: TRACK_COPIES },
    () => companies
  ).flat();

  return (
    <section className="placement-home-section">
      <div className="container">
        <div className="placement-home-card">
          <h2
            ref={titleRef}
            className={`placement-main-title ${titleVisible ? "title-sweep" : ""}`}
          >
            Our Students in Top Companies
          </h2>
          <p className="placement-quote">We go beyond Conventional Education</p>

          <div
            className="placement-marquee"
            onClick={() => setIsPaused((prev) => !prev)}
            title={isPaused ? "Click to resume" : "Click to pause"}
            role="button"
            aria-label={
              isPaused
                ? "Resume companies scrolling"
                : "Pause companies scrolling"
            }
            aria-pressed={isPaused}
          >
            <div
              className={`placement-marquee-track ${isPaused ? "is-paused" : ""}`}
              style={{
                "--placement-marquee-duration": `${companies.length * SECONDS_PER_CARD}s`,
              }}
            >
              {scrollingCompanies.map((company, index) => (
                <div
                  key={`${company.id}-${index}`}
                  className="placement-company-item"
                  aria-hidden={index >= companies.length}
                >
                  <article
                    className={`placement-company-card ${company.cardClass}`}
                  >
                    <div className="placement-company-logo">
                      <Image
                        src={company.logo}
                        alt={index < companies.length ? company.name : ""}
                        width={72}
                        height={40}
                        className="placement-company-logo-img"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="placement-company-title">{company.title}</h3>
                    <p className="placement-company-text">{company.text}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
