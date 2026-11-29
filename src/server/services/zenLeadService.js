import { getWebsiteCourseAlias, normalizeCourseName } from "../../lib/externalCourseAliases.js";

/**
 * Submit a lead to Zen CRM (external enrollment API).
 * Same endpoint used by the enquiry form.
 *
 * Required env:
 * - EXTERNAL_COURSES_API_KEY (required; no insecure default)
 * - EXTERNAL_ENROLLMENT_API_URL (optional override)
 * - EXTERNAL_COURSES_API_URL (optional override)
 */

const API_URL =
  process.env.EXTERNAL_ENROLLMENT_API_URL ||
  "https://api.zen-urbancode.in/leads/external-enrollment/jobzenter";

const COURSES_API_URL =
  process.env.EXTERNAL_COURSES_API_URL ||
  "https://api.zen-urbancode.in/leads/external-courses/jobzenter";

const FALLBACK_OTHER_COURSE = { id: "CRS-OTH-001", name: "other" };

const EXTRA_COURSE_ALIASES = {
  "react.js": { id: "CRS-REA-002", name: "ReactJS" },
  "reactjs": { id: "CRS-REA-002", name: "ReactJS" },
  "next.js development": { id: "CRS-NEX-001", name: "NextJS" },
  "nextjs": { id: "CRS-NEX-001", name: "NextJS" },
  "aws & devops": { id: "CRS-AWS-002", name: "AWS & Devops" },
  "aws devops": { id: "CRS-AWS-002", name: "AWS & Devops" },
  "software testing": { id: "CRS-JAV-003", name: "Java Selenium" },
  "digital marketing": { id: "CRS-DIG-001", name: "Digital marketing" },
  "ui/ux": { id: "CRS-UI-001", name: "UI/UX" },
  "ui/ux designing": { id: "CRS-UI-001", name: "UI/UX" },
  "core python": { id: "CRS-COR-001", name: "Core Python" },
  "python": { id: "CRS-COR-001", name: "Core Python" },
  "core java": { id: "CRS-COR-002", name: "Core Java" },
  "power bi": { id: "CRS-POW-001", name: "Power BI" },
  "power automate": { id: "CRS-POW-002", name: "power Automation" },
  "data analytics": { id: "CRS-DAT-001", name: "Data Analytics" },
  "data engineering": { id: "CRS-DAT-002", name: "Data Engineering" },
  "cyber security": { id: "CRS-CYB-001", name: "Cyber Security" },
  "ethical hacking": { id: "CRS-CYB-001", name: "Cyber Security" },
  "salesforce": { id: "CRS-SAL-001", name: "Salesforce" },
  "medical billing": { id: "CRS-MED-002", name: "Medical Billing" },
  "medical coding": { id: "CRS-MED-001", name: "Medical Coding" },
  "ccna": { id: "CRS-CCN-001", name: "CCNA" },
  "other": FALLBACK_OTHER_COURSE,
  "help me choose my course": FALLBACK_OTHER_COURSE,
};

const COURSE_CACHE_TTL_MS = 10 * 60 * 1000;
let cachedCourses = null;
let cachedCoursesAt = 0;

function resolveApiKey(raw) {
  if (raw == null || String(raw).trim() === "") {
    return null;
  }
  const value = String(raw).trim().replace(/^["']|["']$/g, "");
  const match = value.match(/^x-api-key\s*:\s*(.+)$/i);
  return (match ? match[1] : value).trim() || null;
}

function getApiKey() {
  return resolveApiKey(process.env.EXTERNAL_COURSES_API_KEY);
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizePhoneForZen(phone) {
  const digits = clean(phone).replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits || clean(phone);
}

function normalizeKey(value) {
  return normalizeCourseName(value);
}

async function getZenCourses(apiKey) {
  const now = Date.now();
  if (cachedCourses && now - cachedCoursesAt < COURSE_CACHE_TTL_MS) {
    return cachedCourses;
  }
  try {
    const res = await fetch(COURSES_API_URL, {
      headers: { "x-api-key": apiKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return cachedCourses || [];
    const payload = await res.json().catch(() => null);
    const list = Array.isArray(payload?.courses) ? payload.courses : [];
    cachedCourses = list
      .map((item) => ({
        id: String(item.course_id || item.id || "").trim(),
        name: String(item.course_name || item.name || "").trim(),
      }))
      .filter((c) => c.id && c.name);
    cachedCoursesAt = now;
    return cachedCourses;
  } catch {
    return cachedCourses || [];
  }
}

async function resolveZenCourse(course, courseId, apiKey) {
  const rawCourse = clean(course);
  const rawCourseId = clean(courseId);

  // If both or courseId is given, resolve alias if available
  const alias = getWebsiteCourseAlias(rawCourse);

  if (rawCourseId) {
    return {
      course: alias?.name || rawCourse || undefined,
      course_id: rawCourseId,
      fallbackTopic: null,
    };
  }

  const key = normalizeKey(rawCourse);
  const resolvedAlias = alias || EXTRA_COURSE_ALIASES[key];
  if (resolvedAlias) {
    return {
      course: resolvedAlias.name,
      course_id: resolvedAlias.id,
      fallbackTopic: resolvedAlias.id === FALLBACK_OTHER_COURSE.id && key !== "other" ? rawCourse : null,
    };
  }

  const zenCourses = await getZenCourses(apiKey);
  const matched = zenCourses.find((c) => normalizeKey(c.name) === key);
  if (matched) {
    return {
      course: matched.name,
      course_id: matched.id,
      fallbackTopic: null,
    };
  }

  return {
    course: FALLBACK_OTHER_COURSE.name,
    course_id: FALLBACK_OTHER_COURSE.id,
    fallbackTopic: rawCourse || null,
  };
}

async function postToZen(apiKey, payload) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  return { res, data };
}

/**
 * @param {{ name: string, mobile_number?: string, phone?: string, email?: string, pincode?: string, course?: string, course_id?: string, mode?: string, message?: string, source?: string, leadSource?: string, lead_source?: string }} body
 * @returns {Promise<{ lead_id: string|null, message: string }>}
 */
export async function submitZenLead(body) {
  const API_KEY = getApiKey();
  if (!API_KEY) {
    const err = new Error(
      "Lead service is not configured. Set EXTERNAL_COURSES_API_KEY on the server."
    );
    err.status = 503;
    throw err;
  }

  const name = clean(body.name);
  const mobile_number = normalizePhoneForZen(body.mobile_number || body.phone);
  const email = clean(body.email);
  const pincode = clean(body.pincode);
  const rawCourse = clean(body.course);
  const rawCourseId = clean(body.course_id);
  const mode = clean(body.mode);
  const rawMessage = clean(body.message);
  const specificSource = clean(body.source || body.leadSource || body.lead_source);
  // CRM Source field must ALWAYS be "Website" for all Jobzenter website leads
  const crmSource = "Website";

  if (!name || !mobile_number) {
    const err = new Error("Name and mobile number are required.");
    err.status = 400;
    throw err;
  }

  if (!rawCourseId && !rawCourse) {
    const err = new Error("Please select a course.");
    err.status = 400;
    throw err;
  }

  const resolved = await resolveZenCourse(rawCourse, rawCourseId, API_KEY);
  
  // Format message: include specific form context if not generic website
  let message = rawMessage;
  const tags = [];
  if (specificSource && !/^website$/i.test(specificSource) && !rawMessage.toLowerCase().includes(specificSource.toLowerCase())) {
    tags.push(`[Form: ${specificSource}]`);
  }
  if (resolved.fallbackTopic) {
    tags.push(`[Topic: ${resolved.fallbackTopic}]`);
  }
  if (tags.length > 0) {
    message = `${tags.join(" ")}${rawMessage ? ` ${rawMessage}` : ""}`;
  }

  const payload = {
    name,
    mobile_number,
    ...(email && { email }),
    ...(pincode && { pincode }),
    ...(resolved.course && { course: resolved.course }),
    ...(resolved.course_id && { course_id: resolved.course_id }),
    ...(mode && { mode }),
    source: crmSource,
    lead_source: crmSource,
    ...(message && { message }),
  };

  let { res, data } = await postToZen(API_KEY, payload);

  // If a supplied course_id/course wasn't found in Zen, retry with CRS-OTH-001 ("other")
  if (
    !res.ok &&
    /not found in database/i.test(String(data?.error || "")) &&
    resolved.course_id !== FALLBACK_OTHER_COURSE.id
  ) {
    const retryPayload = {
      ...payload,
      course: FALLBACK_OTHER_COURSE.name,
      course_id: FALLBACK_OTHER_COURSE.id,
      source: crmSource,
      lead_source: crmSource,
      message: `[Topic: ${rawCourse || rawCourseId}]${message ? ` ${message}` : ""}`,
    };
    ({ res, data } = await postToZen(API_KEY, retryPayload));
  }

  if (!res.ok) {
    const err = new Error(data?.error || "Failed to submit enquiry");
    err.status = res.status;
    throw err;
  }

  return {
    lead_id: data?.lead_id ?? null,
    message: data?.message || "Lead submitted successfully",
  };
}
