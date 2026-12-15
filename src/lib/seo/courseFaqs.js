/**
 * Individual course-page FAQs (Chennai + Pallikaranai versions).
 *
 * Question set per course =
 *   1. reference-derived FAQs, in the reference order:
 *        - topic / why-choose FAQs   -> authored in `courseFaqSets.js`
 *        - "core modules" FAQ        -> generated from the course's real modules
 *        - "duration and batch" FAQ  -> generated from the course's real duration
 *   2. the course's own hand-written FAQs (if it has any; catalogue courses with
 *      generated stub FAQs are skipped so nothing generic is repeated)
 *   3. the two location FAQs ("Where can I attend…" / "suitable for freshers…")
 *
 * Chennai and Pallikaranai pages differ only through the `{place}` token and the
 * location-specific generated answers.
 *
 * Server-side only: imports the large authored FAQ data, so do not import this
 * file from a client component.
 */
import COURSE_FAQ_SETS from "@/components/courses/courseFaqSets";
import { buildLocationFaqs } from "@/lib/seo/homeLocations";

const SITE_PHONE = "+91 90577 70577";
const CAMPUS_ADDRESS = "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100";

const DISPLAY_NAME = {
  "java-for-test-automation": "Java for Test Automation",
};

const GENERIC_MODULE_TITLES = new Set([
  "Getting Started",
  "Core Skills",
  "Projects & Career",
]);

function placeLabel(location) {
  return location === "pallikaranai" ? "Pallikaranai, Chennai" : "Chennai";
}

function fill(text, location) {
  return String(text || "").replace(/\{place\}/g, placeLabel(location));
}

function displayName(course) {
  return DISPLAY_NAME[course.slug] || course.title;
}

function joinList(items) {
  const list = items.filter(Boolean);
  if (list.length <= 1) return list.join("");
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

function cleanTitle(value) {
  return String(value || "")
    .replace(/\s*&\s*/g, " and ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Real module titles, or the listed topics for catalogue courses. */
function modulesAnswer(course) {
  const name = displayName(course);
  const modules = Array.isArray(course.courseContentData) ? course.courseContentData : [];
  const realModules = modules.filter((m) => m?.title && !GENERIC_MODULE_TITLES.has(m.title));
  const topics = (course.whatYouLearnData || []).map((t) => t?.title).filter(Boolean);

  if (realModules.length >= 3) {
    const titles = realModules.map((m) => cleanTitle(m.title));
    return `The ${name} outline is organised into ${realModules.length} modules: ${joinList(titles)}. You work through them in that order with mentor guidance, moving from concepts to hands-on practice.`;
  }

  if (topics.length > 0) {
    return `The topics listed for ${name} are ${joinList(topics.map(cleanTitle))}. The outline starts with course setup and tools, moves into these core skills, and finishes with a portfolio-style project and interview preparation.`;
  }

  return `The ${name} outline starts with fundamentals and tools, moves into practical exercises and ends with a project and interview preparation. Ask our team for the detailed module list when you enquire.`;
}

function durationSentence(course) {
  const duration = String(course.duration || "").trim();
  return duration
    ? `${displayName(course)} is listed as a ${duration} programme.`
    : `The total duration of ${displayName(course)} is confirmed when you enquire.`;
}

function durationAnswer(course, location) {
  const name = displayName(course);
  if (location === "pallikaranai") {
    return `${name} is taught at Jobzenter's campus at ${CAMPUS_ADDRESS}. ${durationSentence(
      course
    )} Class mode, weekday or weekend timing and the next batch date are confirmed when you enquire, so call ${SITE_PHONE}, visit the campus or use the enquiry form.`;
  }
  return `Jobzenter teaches ${name} from its campus in Pallikaranai, Chennai, and learners from across Chennai can enquire. ${durationSentence(
    course
  )} Class mode, weekday or weekend timing and the next batch date are confirmed when you enquire, so call ${SITE_PHONE} or use the enquiry form.`;
}

function generated(course, kind, location) {
  const name = displayName(course);
  if (kind === "core-modules") {
    return {
      question: `What topics and modules are included in ${name} at Jobzenter?`,
      answer: modulesAnswer(course),
    };
  }
  return {
    question: `What is the duration and batch schedule for ${name} in ${placeLabel(location)}?`,
    answer: durationAnswer(course, location),
  };
}

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "of", "in", "for", "and", "to", "what", "how", "does",
  "do", "can", "i", "with", "at", "from", "it", "this", "my", "me", "will", "be", "on",
  "should", "why", "which", "who", "where", "when", "course", "courses", "training",
  "jobzenter", "chennai", "pallikaranai", "nearby", "areas", "learners", "other", "parts",
]);

function words(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9+#.]+/g, " ")
    .split(" ")
    .filter(Boolean);
}

/** Content words of a question, ignoring the course name and filler words. */
function questionTokens(question, titleWords) {
  return new Set(words(question).filter((w) => !STOP_WORDS.has(w) && !titleWords.has(w)));
}

/** True when two questions ask essentially the same thing. */
function isSimilar(a, b) {
  if (a.size === 0 || b.size === 0) return false;
  let shared = 0;
  a.forEach((word) => {
    if (b.has(word)) shared += 1;
  });
  return shared / (a.size + b.size - shared) >= 0.6;
}

/** Reference-derived FAQs only (used for validation / reporting). */
export function buildReferenceCourseFaqs(course, location = "chennai") {
  const set = COURSE_FAQ_SETS[course?.slug];
  if (!set) return [];

  const authored = new Map(set.items.map((item) => [item.ref, item]));
  const result = [];
  let hasModules = false;
  let hasDuration = false;

  set.layout.forEach((kind, index) => {
    if (kind === "core-modules") {
      hasModules = true;
      result.push(generated(course, kind, location));
    } else if (kind === "duration-batch") {
      hasDuration = true;
      result.push(generated(course, kind, location));
    } else {
      const item = authored.get(index);
      if (item) {
        result.push({ question: fill(item.q, location), answer: fill(item.a, location) });
      }
    }
  });

  if (!hasModules) result.push(generated(course, "core-modules", location));
  if (!hasDuration) result.push(generated(course, "duration-batch", location));
  return result;
}

/** Everything shown (and put in FAQPage schema) on an individual course page. */
export function buildCoursePageFaqs(course, location = "chennai") {
  const referenceFaqs = buildReferenceCourseFaqs(course, location);
  const ownFaqs = course?.faqGenerated ? [] : course?.faqData || [];
  const locationFaqs = buildLocationFaqs({
    title: displayName(course || {}),
    kind: "course",
    location,
  });

  const titleWords = new Set(words(displayName(course || {})));
  const seen = referenceFaqs.map((faq) => questionTokens(faq.question, titleWords));
  const extras = [...ownFaqs, ...locationFaqs].filter((faq) => {
    const key = questionTokens(faq.question, titleWords);
    if (seen.some((other) => isSimilar(key, other))) return false;
    seen.push(key);
    return true;
  });

  return [...referenceFaqs, ...extras];
}

export { COURSE_FAQ_SETS };
