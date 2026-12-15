'use client';

import dynamic from "next/dynamic";
import { IoChevronDownSharp, IoCall, IoAirplane } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import { trackLeadEvent } from "@/lib/leads/trackLeadEvent";
import {
  compilerPath,
  coursesIndexPath,
  locationFromPathname,
  studyAbroadPath,
} from "@/lib/seo/locationPaths";
import "./Navbar.css";

const ChatbotWidget = dynamic(() => import("./common/ChatbotWidget"), { ssr: false });
const StudyAbroadTransition = dynamic(() => import("./common/StudyAbroadTransition"), {
  ssr: false,
});
const EnquiryFormModal = dynamic(() => import("./enquiryForm/EnquiryFormModal"), {
  ssr: false,
});

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isStudyAbroadTransitionVisible, setIsStudyAbroadTransitionVisible] = useState(false);
  const [pendingPath, setPendingPath] = useState("");
  const [loadChatbot, setLoadChatbot] = useState(false);
  const [isNavAtTop, setIsNavAtTop] = useState(true);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const navLocation = locationFromPathname(pathname);
  const navItems = [
    {
      label: "Courses",
      path: coursesIndexPath(navLocation),
      hasDropdown: false,
    },
    {
      label: "Our Journey",
      path: "#",
      hasDropdown: true,
      dropdownItems: [
        { label: "About Us", path: "/aboutus" },
        { label: "Our Team", path: "/our-team" },
        { label: "Our Students", path: "/our-students" },
      ],
    },
    {
      label: "Compiler",
      path: compilerPath(navLocation),
      altPaths: ["/compiler"],
      hasDropdown: false,
    },
    {
      label: "Career Lab",
      path: "#",
      hasDropdown: true,
      dropdownItems: [
        { label: "Resume Building", path: "/career-lab/resume-building" },
        { label: "Placement Preparation", path: "/career-lab/placement-preparation" },
        { label: "Interview Preparation", path: "/career-lab/interview-preparation" },
        { label: "Mock Interviews", path: "/career-lab/mock-interviews" },
      ],
    },
    { label: "Tech Blogs", path: "/blogs", hasDropdown: false },
    {
      label: "Study Abroad",
      path: studyAbroadPath(navLocation),
      altPaths: ["/study-abroad"],
      isStudyAbroad: true,
      hasDropdown: false,
    },
    { label: "Reach Us", path: "/reach-us", hasDropdown: false },
  ];

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const navbarRef = useRef(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const closeDropdownTimer = useRef(null);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const scheduleChatbot = () => setLoadChatbot(true);
    if (typeof requestIdleCallback !== "undefined") {
      const idleId = requestIdleCallback(scheduleChatbot, { timeout: 3000 });
      return () => cancelIdleCallback(idleId);
    }
    const timeoutId = setTimeout(scheduleChatbot, 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const updateNavMetrics = () => {
      if (!navbarRef.current) return;
      const navHeight = navbarRef.current.offsetHeight;
      document.documentElement.style.setProperty("--nav-height", `${navHeight}px`);
      // No body padding — page heroes bleed under the glass navbar
      document.body.style.paddingTop = "";
    };

    updateNavMetrics();
    window.addEventListener("resize", updateNavMetrics);
    return () => {
      window.removeEventListener("resize", updateNavMetrics);
      document.body.style.paddingTop = "";
      document.documentElement.style.removeProperty("--nav-height");
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsNavAtTop(window.scrollY < 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 992);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!navbarRef.current) return;
    const navHeight = navbarRef.current.offsetHeight;
    document.documentElement.style.setProperty("--nav-height", `${navHeight}px`);
    document.body.style.paddingTop = "";
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) setOpenDropdown(null);
  }, [isOpen]);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-open", isOpen);
    return () => document.body.classList.remove("mobile-nav-open");
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeDropdownTimer.current) {
        clearTimeout(closeDropdownTimer.current);
      }
    };
  }, []);

  const handleDropdownToggle = (label) => {
    if (closeDropdownTimer.current) {
      clearTimeout(closeDropdownTimer.current);
      closeDropdownTimer.current = null;
    }
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const handleDropdownOpen = (label) => {
    if (closeDropdownTimer.current) {
      clearTimeout(closeDropdownTimer.current);
      closeDropdownTimer.current = null;
    }
    if (isDesktop) {
      setOpenDropdown(label);
    }
  };

  const handleDropdownClose = (event, label) => {
    if (!isDesktop) return;
    const relatedTarget = event?.relatedTarget;
    // relatedTarget can be a Text node (no .closest) when the pointer moves onto link text
    if (
      relatedTarget instanceof Element &&
      relatedTarget.closest(`[data-dropdown="${label}"]`)
    ) {
      return;
    }
    closeDropdownTimer.current = setTimeout(() => {
      setOpenDropdown((current) => (current === label ? null : current));
      closeDropdownTimer.current = null;
    }, 300);
  };

  const handleNavLinkClick = (event, item) => {
    if (item.hasDropdown && !isDesktop && openDropdown !== item.label) {
      event.preventDefault();
      setOpenDropdown(item.label);
    }
  };

  const handleDropdownNavigation = (path) => {
    if (closeDropdownTimer.current) {
      clearTimeout(closeDropdownTimer.current);
      closeDropdownTimer.current = null;
    }
    router.push(path);
    setOpenDropdown(null);
    setIsOpen(false);
  };

  const startStudyAbroadTransition = (path) => {
    setPendingPath(path);
    setIsStudyAbroadTransitionVisible(true);
    setIsOpen(false);
    setOpenDropdown(null);
  };

  const handleStudyAbroadTransitionComplete = () => {
    if (pendingPath) {
      router.push(pendingPath);
      // Wait a bit before hiding the overlay to cover the page load time
      setTimeout(() => {
        setIsStudyAbroadTransitionVisible(false);
        setPendingPath("");
      }, 600);
    } else {
      setIsStudyAbroadTransitionVisible(false);
    }
  };

  return (
    <nav
      ref={navbarRef}
      className={`navbar navbar-expand-lg navbar-custom fixed-top ${
        isNavAtTop ? "navbar-at-top" : "navbar-scrolled"
      }`}
    >
      <div className="container-fluid navbar-inner-container h-100">
        <Link href="/" className="navbar-brand d-flex align-items-center">
          <Image
            src="/logo.webp"
            alt="Jobzenter Logo"
            width={140}
            height={40}
            className="img-fluid navbar-logo"
            loading="eager"
          />
        </Link>

        <button
          className={`navbar-toggler navbar-toggler-custom ${isOpen ? "collapsed" : ""}`}
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-line" />
          <span className="navbar-toggler-line" />
          <span className="navbar-toggler-line" />
        </button>

        <div
          className={`navbar-collapse-custom justify-content-end ${isOpen ? "show" : ""}`}
          id="navbarSupportedContent"
        >
          <ul
            className="navbar-nav nav-links mb-3 mb-lg-0"
            onMouseEnter={() => {
              if (closeDropdownTimer.current) {
                clearTimeout(closeDropdownTimer.current);
                closeDropdownTimer.current = null;
              }
            }}
            onMouseLeave={() => {
              if (!isDesktop) return;
              if (closeDropdownTimer.current) clearTimeout(closeDropdownTimer.current);
              closeDropdownTimer.current = setTimeout(() => {
                setOpenDropdown(null);
                closeDropdownTimer.current = null;
              }, 500);
            }}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.path || (item.altPaths || []).includes(pathname);
              const isDropdownOpen = openDropdown === item.label;

              return (
                <li
                  key={`${item.label}-${item.path}`}
                  className={`nav-item d-flex align-items-center ${item.hasDropdown ? "has-dropdown" : ""} ${item.label === "Career Lab" ? "career-lab" : ""
                    } ${isDropdownOpen ? "dropdown-open" : ""}`}
                  data-dropdown={item.label}
                  onMouseEnter={(event) => item.hasDropdown && handleDropdownOpen(item.label)}
                  onMouseLeave={(event) => item.hasDropdown && handleDropdownClose(event, item.label)}
                >
                  <div className="nav-link-wrapper">
                    {item.hasDropdown ? (
                      <Link
                        href={item.path}
                        className={`nav-link ${isActive ? "active nav-link-active" : ""}`}
                        onClick={(event) => handleNavLinkClick(event, item)}
                      >
                        {item.label === "Study Abroad" ? (
                          <span className="study-abroad-label">
                            {item.label}
                            <IoAirplane className="airplane-icon" />
                          </span>
                        ) : (
                          item.label
                        )}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={`nav-link btn-reset ${isActive ? "active nav-link-active" : ""}`}
                        onClick={() => {
                          if (item.isStudyAbroad && !isActive) {
                            startStudyAbroadTransition(item.path);
                            return;
                          }
                          setIsOpen(false);
                          router.push(item.path);
                        }}
                      >
                        {item.label === "Study Abroad" ? (
                          <span className="study-abroad-label">
                            {item.label}
                            <IoAirplane className="airplane-icon" />
                          </span>
                        ) : (
                          item.label
                        )}
                      </button>
                    )}

                    {item.hasDropdown && (
                      <button
                        type="button"
                        className="dropdown-toggle-button"
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        aria-label={`${item.label} menu`}
                        onClick={() => handleDropdownToggle(item.label)}
                      >
                        <IoChevronDownSharp size={14} className={`dropdown-icon ${isDropdownOpen ? "open" : ""}`} />
                      </button>
                    )}
                  </div>

                  {item.hasDropdown && item.dropdownItems && (
                    <>
                      {isDesktop ? (
                        <ul
                          className={`dropdown-menu-custom ${isDropdownOpen ? "show" : ""}`}
                          data-dropdown={item.label}
                        >
                          {item.dropdownItems.map((dropdownItem) => {
                            const isDropdownActive = pathname === dropdownItem.path;
                            return (
                              <li key={dropdownItem.path}>
                                <Link
                                  href={dropdownItem.path}
                                  className={`dropdown-item-custom ${isDropdownActive ? "active" : ""}`}
                                  onClick={() => setOpenDropdown(null)}
                                >
                                  {dropdownItem.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <>
                          <div
                            className={`mobile-dropdown-overlay ${isDropdownOpen ? "show" : ""}`}
                            onClick={() => setOpenDropdown(null)}
                          />

                          <div className={`mobile-dropdown-panel ${isDropdownOpen ? "show" : ""}`} data-dropdown={item.label}>
                            <div className="mobile-dropdown-body">
                              {item.dropdownItems.map((dropdownItem) => {
                                const isDropdownActive = pathname === dropdownItem.path;
                                return (
                                  <button
                                    key={dropdownItem.path}
                                    type="button"
                                    className={`mobile-dropdown-item ${isDropdownActive ? "active" : ""}`}
                                    onClick={() => handleDropdownNavigation(dropdownItem.path)}
                                  >
                                    {dropdownItem.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          {/* CALL + BOOK DEMO */}
          <div className="ms-lg-4 navbar-cta-group">
            <a
              href="tel:+919057770577"
              className="call-button"
              aria-label="Call Jobzenter"
              onClick={() =>
                trackLeadEvent("call_click", {
                  sectionName: "navbar",
                  buttonName: "Call Button",
                  leadSource: "call",
                })
              }
            >
              <IoCall size={18} />
              <span>+91 9057770577</span>
            </a>
            <button
              type="button"
              className="book-demo-nav"
              aria-label="Book Demo"
              onClick={() => {
                setIsOpen(false);
                setIsDemoOpen(true);
              }}
            >
              <span>Book Demo</span>
              <span className="book-demo-nav-arrow" aria-hidden>
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      {loadChatbot && <ChatbotWidget />}
      {isDemoOpen && (
        <EnquiryFormModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      )}
      {isStudyAbroadTransitionVisible && (
        <StudyAbroadTransition
          isVisible={isStudyAbroadTransitionVisible}
          onComplete={handleStudyAbroadTransitionComplete}
        />
      )}
    </nav>
  );
};

export default Navbar;
