"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { trackLeadEvent } from "@/lib/leads/trackLeadEvent";
import {
  categorySuffix,
  courseSuffix,
  locationFromPathname,
  coursesIndexPath,
} from "@/lib/seo/locationPaths";
import "./Footer.css";

const jumpToTop = () => {
  window.scrollTo(0, 0);
};

const Footer = () => {
  const pathname = usePathname() || "";
  const location = locationFromPathname(pathname);
  const categoryHref = (segment) => `/${segment}${categorySuffix(location)}`;
  const courseHref = (slug) => `/${slug}${courseSuffix(location)}`;

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/jobzenter_official?igsh=dWVwdGs1bWM4ZnBp",
      icon: FaInstagram,
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/919057770577",
      icon: FaWhatsapp,
    },
    {
      label: "Facebook",
      href: "https://facebook.com/jobzenter",
      icon: FaFacebookF,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/jobzenter",
      icon: FaLinkedinIn,
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@jobzenter-k8b?si=0ndW4KGxjIwn6DQv",
      icon: FaYoutube,
    },
  ];

  const courses = [
    { label: "Data Analytics", href: categoryHref("ai-and-data-science") },
    { label: "Software Testing", href: categoryHref("software-testing") },
    { label: "Python Fullstack", href: courseHref("python-fullstack-development") },
    { label: "JAVA Fullstack", href: courseHref("java-fullstack-development") },
    { label: "MERN Stack", href: courseHref("mern-stack-development") },
    { label: "Cloud", href: categoryHref("cloud-computing") },
    {
      label: "CCNA & Networking",
      href: categoryHref("cybersecurity-and-networking"),
    },
  ];
  const quickLinks = [
    { label: "Terms and Conditions", href: "/terms-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Courses We Offer", href: coursesIndexPath(location) },
    location === "pallikaranai"
      ? { label: "Jobzenter Chennai", href: "/" }
      : { label: "Pallikaranai Campus", href: "/pallikaranai" },
  ];

  const servicesLinks = [
    { label: "Resume Building", href: "/career-lab/resume-building" },
    { label: "Placement Preparation", href: "/career-lab/placement-preparation" },
    { label: "Interview Preparation", href: "/career-lab/interview-preparation" },
    { label: "Placement Assistance", href: "/placement" },
  ];

  const contactDetails = [
    {
      icon: FaEnvelope,
      label: "admin@jobzenter.in",
      href: "mailto:admin@jobzenter.in",
    },
    {
      icon: FaPhone,
      label: "+91 90577 70577",
      href: "tel:+919057770577",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Pallikaranai, Chennai, Tamil Nadu",
      href: "/reach-us",
    },
  ];

  return (
    <footer className="footer">
      <div className="container-fluid footer-container">
        <div className="footer-surface">
          <div className="footer-grid">
            <div className="footer-brand">
              <Image
                src="/logo.webp"
                alt="Jobzenter Logo"
                width={140}
                height={40}
                className="footer-logo"
              />
              <p className="footer-social-title">Social Media</p>
              <div className="footer-social">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="footer-social-pill"
                    onClick={() => {
                      if (label === "WhatsApp") {
                        trackLeadEvent("whatsapp_click", {
                          sectionName: "footer",
                          buttonName: "WhatsApp Social",
                          leadSource: "whatsapp",
                        });
                      }
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-list">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link" onClick={jumpToTop}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Courses</h4>
              <ul className="footer-list">
                {courses.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link" onClick={jumpToTop}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Services Links</h4>
              <ul className="footer-list">
                {servicesLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link" onClick={jumpToTop}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Contact With Us</h4>
              <ul className="footer-contact-list">
                {contactDetails.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <Icon size={18} className="footer-contact-icon" />
                    {href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel") ? (
                      <a
                        href={href}
                        className="footer-contact-link"
                        onClick={() => {
                          if (href.startsWith("tel:")) {
                            trackLeadEvent("call_click", {
                              sectionName: "footer",
                              buttonName: "Call Link",
                              leadSource: "call",
                            });
                          }
                        }}
                      >
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className="footer-contact-link" onClick={jumpToTop}>
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copy">Copyright © 2026 Jobzenter. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
