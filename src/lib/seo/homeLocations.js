import {
  DEFAULT_OG_IMAGE,
  SITE_ADDRESS,
  SITE_PHONE,
  SITE_URL,
} from "./site";
import { HOME_FAQS_BY_LOCATION } from "./homeFaqs";

const FULL_ADDRESS = `${SITE_ADDRESS.streetAddress}, ${SITE_ADDRESS.addressLocality}, ${SITE_ADDRESS.addressRegion} ${SITE_ADDRESS.postalCode}`;

export const HOME_LOCATIONS = {
  chennai: {
    key: "chennai",
    path: "/",
    canonical: "/",
    seoTitle:
      "IT Training Institute in Chennai | Jobzenter",
    metaDescription:
      "Build your IT career at Jobzenter, Chennai with Full Stack, Data Analytics, AI, Python, Java and Testing courses, resume building and placement assistance.",
    ogTitle: "IT Training Institute in Chennai | Jobzenter",
    ogDescription:
      "Industry-relevant IT training, practical learning, resume building, interview preparation and placement assistance at Jobzenter, Chennai.",
    ogImageAlt: "Jobzenter IT Training Institute in Chennai",
    twitterTitle: "IT Training Institute in Chennai | Jobzenter",
    twitterDescription:
      "IT training, resume building, interview preparation and placement assistance at Jobzenter, Chennai.",
    webPageTitle: "IT Training Institute in Chennai | Jobzenter",
    breadcrumbItems: [{ name: "Home", path: "/" }],
    heroTitlePrefix: "IT Training Institute and Career Development Center in ",
    heroTitleAccent: "Chennai",
    heroSubtitle: [
      "Build your career with industry-relevant IT training, practical learning, resume building, interview preparation and placement assistance at Jobzenter, Chennai.",
      "Explore professional training programs in Full Stack Development, Data Analytics, Artificial Intelligence, Python, Java, Software Testing and other in-demand technologies.",
    ],
    demandingSubtitle:
      "The IT training paths Chennai learners enquire about most — pick a category to see every course.",
    trendingSubtitle:
      "Popular job-oriented courses for Chennai learners — open a course page for topics, modules and enquiry options.",
    intro: {
      heading: "IT training for learners across Chennai",
      paragraphs: [
        "Jobzenter is an IT training and career development institute for freshers, graduates, career switchers and working professionals across Chennai. Choose from 67 courses in 14 categories, from Full Stack and Software Testing to Cloud, Data and AI, and pair any of them with Career Lab support.",
        "Every programme is built around practice: guided labs, assignments and project-style work, followed by resume, interview and mock-interview preparation. Our campus is in Pallikaranai, Chennai, and our team can help you pick the right course before you commit.",
      ],
      highlights: [
        "67 courses in 14 categories",
        "Career Lab: resume, interviews, mock rounds",
        "Placement assistance — no job guarantee",
        "Campus in Pallikaranai, Chennai",
      ],
    },
    whyLead:
      "What learners in Chennai get with Jobzenter: guided practice, interview preparation and career support, with honest expectations about outcomes.",
    successLead:
      "Feedback from Jobzenter learners about mentoring, projects and Career Lab. Individual results vary and no job is guaranteed.",
    interview: {
      heading: "Interview Questions & Mock Interview Prep in Chennai",
      lead: "Prepare for technical and HR rounds with Jobzenter Career Lab through interview preparation, mock interviews, resume building and placement preparation.",
    },
    faqLead:
      "Answers about Jobzenter's IT courses, Career Lab and placement assistance for learners in Chennai.",
    faqs: HOME_FAQS_BY_LOCATION.chennai,
  },

  pallikaranai: {
    key: "pallikaranai",
    path: "/pallikaranai",
    canonical: "/pallikaranai",
    seoTitle:
      "IT Training Institute in Pallikaranai | Jobzenter",
    metaDescription:
      "Start your IT career at Jobzenter, Pallikaranai, Chennai with practical training, resume building, interview preparation and placement assistance.",
    ogTitle: "IT Training Institute in Pallikaranai | Jobzenter",
    ogDescription:
      "Learn in-demand technologies through practical training, resume building, interview preparation and placement assistance at Jobzenter, Pallikaranai, Chennai.",
    ogImageAlt: "Jobzenter IT Training Institute in Pallikaranai, Chennai",
    twitterTitle: "IT Training Institute in Pallikaranai | Jobzenter",
    twitterDescription:
      "Practical IT training, resume building, interview preparation and placement assistance at Jobzenter, Pallikaranai, Chennai.",
    webPageTitle: "IT Training Institute in Pallikaranai | Jobzenter",
    breadcrumbItems: [
      { name: "Home", path: "/" },
      { name: "Pallikaranai", path: "/pallikaranai" },
    ],
    heroTitlePrefix: "IT Training Institute and Career Development Center in ",
    heroTitleAccent: "Pallikaranai, Chennai",
    heroSubtitle:
      "Start your IT career with Jobzenter in Pallikaranai, Chennai. Learn in-demand technologies through practical training, improve your technical skills and prepare for career opportunities with resume building, interview preparation and placement assistance.",
    demandingSubtitle:
      "Course categories most often asked about at our Pallikaranai campus — open one to see every programme.",
    trendingSubtitle:
      "Popular job-oriented courses at Jobzenter Pallikaranai — open a course page for topics, modules and enquiry options.",
    intro: {
      heading: "Your IT training campus in Pallikaranai",
      paragraphs: [
        "Jobzenter's campus is at Kamakoti Nagar, Pallikaranai, close to Medavakkam, Perumbakkam, Madipakkam and the OMR corridor. It is the place to study IT courses with mentors, practise on projects and prepare for interviews in Career Lab.",
        "You can explore 67 courses in 14 categories, then visit the campus, call us or send an enquiry. Our team will match a course to your background and schedule and tell you which class modes and batches are currently open.",
      ],
      highlights: [
        "Kamakoti Nagar, Pallikaranai, Chennai 600100",
        "67 courses in 14 categories",
        "Career Lab on the same campus",
        "Placement assistance — no job guarantee",
      ],
    },
    whyLead:
      "Why learners choose to study at Jobzenter Pallikaranai: mentor support, practical work and career preparation in one place.",
    successLead:
      "Feedback from learners who trained with Jobzenter. Individual results vary and no job is guaranteed.",
    interview: {
      heading: "Interview Prep & Mock Interviews at Jobzenter Pallikaranai",
      lead: "Practise technical and HR rounds in Career Lab with interview preparation, mock interviews, resume building and placement preparation before you apply.",
    },
    faqLead:
      "Answers about our Pallikaranai campus, courses, Career Lab and placement assistance.",
    faqs: HOME_FAQS_BY_LOCATION.pallikaranai,
  },
};

/* -------------------------------------------------------------------------
 * Shared location text helpers (course cards, category cards, FAQs).
 * Jobzenter has ONE physical campus: Pallikaranai, Chennai.
 * ---------------------------------------------------------------------- */

/** Short label used in titles: "Chennai" | "Pallikaranai" */
export function locationLabel(location = "chennai") {
  return location === "pallikaranai" ? "Pallikaranai" : "Chennai";
}

/** Natural-language label: "Chennai" | "Pallikaranai, Chennai" */
export function locationLabelFull(location = "chennai") {
  return location === "pallikaranai" ? "Pallikaranai, Chennai" : "Chennai";
}

/** "Full Stack Development" -> "Full Stack Development Course in Chennai" */
export function formatLocationCardTitle(baseTitle, location = "chennai") {
  const base = String(baseTitle || "").trim();
  if (!base) return "";
  const label = locationLabel(location);
  if (/\b(course|courses|training)$/i.test(base)) {
    return `${base} in ${label}`;
  }
  return `${base} Course in ${label}`;
}

/**
 * Re-targets an existing description to the active location.
 * Existing Chennai / Pallikaranai mentions are normalised; if none exist,
 * a short natural sentence is appended. Original course facts are untouched.
 */
export function formatLocationCardDescription(baseDesc, location = "chennai") {
  const text = String(baseDesc || "").trim();
  const full = locationLabelFull(location);
  if (!text) return "";

  let out = text
    .replace(/Pallikaranai,\s*Chennai/g, "Chennai")
    .replace(/Pallikaranai/g, "Chennai");

  if (/\bChennai\b/.test(out)) {
    if (location === "pallikaranai") {
      out = out.replace(/\bChennai\b/, "Pallikaranai, Chennai");
    }
    return out;
  }

  const tail =
    location === "pallikaranai"
      ? `Available at our ${full} campus.`
      : `Available for learners in ${full}.`;
  return `${out.replace(/\s*$/, "")}${/[.!?]$/.test(out) ? "" : "."} ${tail}`;
}

const CAMPUS_ADDRESS = FULL_ADDRESS;

/**
 * Location-specific FAQs appended to category/course FAQs.
 * Chennai = city-wide search intent. Pallikaranai = actual campus intent.
 */
export function buildLocationFaqs({ title, kind = "course", location = "chennai" }) {
  const noun = kind === "category" ? "courses" : "training";
  const topic = String(title || "").trim();

  if (location === "pallikaranai") {
    return [
      {
        question: `Where can I attend ${topic} ${noun} in Pallikaranai?`,
        answer: `Jobzenter's campus is at ${CAMPUS_ADDRESS}. Call ${SITE_PHONE} or use Reach Us to confirm current ${topic} batch timings and class mode.`,
      },
      {
        question: `Is ${topic} ${noun} in Pallikaranai suitable for freshers from nearby areas?`,
        answer: `Freshers, job seekers and working professionals from Pallikaranai, Kamakoti Nagar and nearby South Chennai can enquire. Confirm prerequisites and batch suitability with our team before joining.`,
      },
    ];
  }

  return [
    {
      question: `Where can I join ${topic} ${noun} in Chennai?`,
      answer: `Jobzenter offers ${topic} ${noun} for learners across Chennai from its Pallikaranai campus at ${CAMPUS_ADDRESS}. Enquire to confirm current batches and class mode.`,
    },
    {
      question: `Can learners from other parts of Chennai enquire about ${topic}?`,
      answer: `Yes. Learners from across Chennai can enquire. Jobzenter's only physical campus is in Pallikaranai, so please confirm classroom or online options with our team.`,
    },
  ];
}

/** Category FAQs shown on the page (and in its FAQPage schema). */
export function buildCategoryFaqs(category, location = "chennai") {
  return [
    ...(category?.faqs || []),
    ...buildLocationFaqs({ title: category?.title, kind: "category", location }),
  ];
}

/**
 * Location-aware introduction shown on course pages, so the Chennai and
 * Pallikaranai versions of the same course are genuinely different pages.
 */
export function buildCourseLocationCopy(course, location = "chennai") {
  const title = course?.title || "this course";
  if (location === "pallikaranai") {
    return {
      heading: `${title} training at Jobzenter Pallikaranai`,
      paragraphs: [
        `${title} is taught from Jobzenter's campus at Kamakoti Nagar, Pallikaranai, close to Medavakkam, Perumbakkam and the OMR corridor. Visit the campus or call ${SITE_PHONE} to talk through the course with our team.`,
        `Ask which class mode and batch timings are currently open for ${title}. Career Lab sessions for resumes, interviews and mock rounds are available alongside the course.`,
      ],
    };
  }
  return {
    heading: `${title} training in Chennai`,
    paragraphs: [
      `Jobzenter offers ${title} training to learners across Chennai from its Pallikaranai campus (${CAMPUS_ADDRESS}). Compare the topics and modules below, then enquire for current batch options.`,
      `Our team can help you decide whether ${title} suits your background, and whether classroom or online options are open. Career Lab support for resumes, interviews and mock rounds is available alongside the course.`,
    ],
  };
}

export function getHomeLocationConfig(locationKey = "chennai") {
  return HOME_LOCATIONS[locationKey] || HOME_LOCATIONS.chennai;
}

export function getHomeLocationMetadata(locationKey = "chennai") {
  const cfg = getHomeLocationConfig(locationKey);
  const url = cfg.path === "/" ? SITE_URL : `${SITE_URL}${cfg.path}`;

  return {
    title: cfg.seoTitle,
    description: cfg.metaDescription,
    alternates: { canonical: cfg.canonical },
    openGraph: {
      title: cfg.ogTitle,
      description: cfg.ogDescription,
      url,
      siteName: "Jobzenter",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          alt: cfg.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.twitterTitle,
      description: cfg.twitterDescription,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
