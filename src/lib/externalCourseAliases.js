/**
 * Maps Jobzenter website course titles to the external Zen CRM courses API.
 * IDs are used so submit works even before the courses dropdown finishes loading.
 */
const WEBSITE_TO_EXTERNAL_COURSE = {
  // Java & Full Stack
  "java full stack development": { id: "CRS-JAV-002", name: "Java Fullstack" },
  "java fullstack development": { id: "CRS-JAV-002", name: "Java Fullstack" },
  "java full stack": { id: "CRS-JAV-002", name: "Java Fullstack" },
  "java fullstack": { id: "CRS-JAV-002", name: "Java Fullstack" },
  "java": { id: "CRS-JAV-001", name: "Java" },
  "core java": { id: "CRS-COR-002", name: "Core Java" },
  "advanced java": { id: "CRS-ADV-002", name: "Advanced Java" },
  "java for test automation": { id: "CRS-JAV-001", name: "Java" },

  // Python & Full Stack
  "python full stack development": { id: "CRS-PYT-002", name: "Python full stack" },
  "python fullstack development": { id: "CRS-PYT-002", name: "Python full stack" },
  "python full stack": { id: "CRS-PYT-002", name: "Python full stack" },
  "python fullstack": { id: "CRS-PYT-002", name: "Python full stack" },
  "python": { id: "CRS-COR-001", name: "Core Python" },
  "core python": { id: "CRS-COR-001", name: "Core Python" },
  "advanced python": { id: "CRS-ADV-001", name: "Advanced Python " },
  "python for data analytics": { id: "CRS-DAT-001", name: "Data Analytics" },

  // React, Mobile & Web
  "react native": { id: "CRS-REA-001", name: "React Native" },
  "react native development": { id: "CRS-REA-001", name: "React Native" },
  "react-fullstack": { id: "CRS-REA-001", name: "React Native" },
  "react": { id: "CRS-REA-002", name: "ReactJS" },
  "react.js": { id: "CRS-REA-002", name: "ReactJS" },
  "reactjs": { id: "CRS-REA-002", name: "ReactJS" },
  "mern stack": { id: "CRS-MER-001", name: "MERN" },
  "mern stack development": { id: "CRS-MER-001", name: "MERN" },
  "mern": { id: "CRS-MER-001", name: "MERN" },
  "mean stack": { id: "CRS-MEA-001", name: "MEAN" },
  "mean stack development": { id: "CRS-MEA-001", name: "MEAN" },
  "mean": { id: "CRS-MEA-001", name: "MEAN" },
  ".net angular": { id: "CRS-.NE-001", name: ".Net Angular" },
  ".net fullstack development": { id: "CRS-.NE-001", name: ".Net Angular" },
  "dotnet fullstack development": { id: "CRS-.NE-001", name: ".Net Angular" },
  ".net full stack": { id: "CRS-.NE-001", name: ".Net Angular" },
  "next.js development": { id: "CRS-NEX-001", name: "NextJS" },
  "next.js": { id: "CRS-NEX-001", name: "NextJS" },
  "nextjs": { id: "CRS-NEX-001", name: "NextJS" },
  "angular": { id: "CRS-ANG-001", name: "Angular" },
  "web development": { id: "CRS-WEB-001", name: "Web development" },
  "full stack bootcamp": { id: "CRS-FUL-001", name: "FULL STACK BOOTCAMP" },
  "html,css,js": { id: "CRS-HTM-001", name: "HTML,CSS,JS" },
  "typescript": { id: "CRS-HTM-001", name: "HTML,CSS,JS" },

  // Testing & QA
  "selenium": { id: "CRS-JAV-003", name: "Java Selenium" },
  "software testing": { id: "CRS-JAV-003", name: "Java Selenium" },
  "playwright": { id: "CRS-PLA-001", name: "Playwright" },

  // Healthcare
  "medical billing": { id: "CRS-MED-002", name: "Medical Billing" },
  "medical coding": { id: "CRS-MED-001", name: "Medical Coding" },

  // Networking & Cybersecurity
  "ccna": { id: "CRS-CCN-001", name: "CCNA" },
  "ccnp": { id: "CRS-CCN-001", name: "CCNA" },
  "ethical hacking": { id: "CRS-CYB-001", name: "Cyber Security" },
  "cybersecurity": { id: "CRS-CYB-001", name: "Cyber Security" },
  "cyber security": { id: "CRS-CYB-001", name: "Cyber Security" },

  // Cloud & DevOps
  "aws": { id: "CRS-AWS-001", name: "AWS" },
  "aws & devops": { id: "CRS-AWS-002", name: "AWS & Devops" },
  "aws devops": { id: "CRS-AWS-002", name: "AWS & Devops" },
  "cloud devops engineer": { id: "CRS-AWS-002", name: "AWS & Devops" },
  "microsoft azure": { id: "CRS-AZU-001", name: "Azure" },
  "azure": { id: "CRS-AZU-001", name: "Azure" },
  "azure cloud": { id: "CRS-AZU-001", name: "Azure" },
  "google cloud": { id: "CRS-GCP-001", name: "GCP" },
  "google cloud platform": { id: "CRS-GCP-001", name: "GCP" },
  "gcp": { id: "CRS-GCP-001", name: "GCP" },
  "docker & kubernetes": { id: "CRS-DEV-001", name: "Devops" },
  "devops": { id: "CRS-DEV-001", name: "Devops" },

  // Data & Analytics
  "data analytics": { id: "CRS-DAT-001", name: "Data Analytics" },
  "data engineering": { id: "CRS-DAT-002", name: "Data Engineering" },
  "power bi": { id: "CRS-POW-001", name: "Power BI" },
  "excel": { id: "CRS-EXC-001", name: "Excel" },
  "excel for data analytics": { id: "CRS-EXC-001", name: "Excel" },
  "advanced excel for data analytics": { id: "CRS-EXC-001", name: "Excel" },
  "tableau": { id: "CRS-TAB-001", name: "Tableau" },

  // Database
  "sql": { id: "CRS-SQL-001", name: "SQL BOOTCAMP" },
  "sql for data analytics": { id: "CRS-SQL-001", name: "SQL BOOTCAMP" },
  "database management": { id: "CRS-SQL-001", name: "SQL BOOTCAMP" },
  "mysql": { id: "CRS-MYS-001", name: "MySQL" },
  "postgresql": { id: "CRS-POS-001", name: "PostgreSQL" },
  "mongodb": { id: "CRS-MON-001", name: "MongoDB" },
  "mssql": { id: "CRS-MSS-001", name: "MSSQL" },

  // Languages & Foundations
  "c programming": { id: "CRS-C-001", name: "C" },
  "c": { id: "CRS-C-001", name: "C" },
  "c++": { id: "CRS-C++-001", name: "C++" },
  "dsa": { id: "CRS-DSA-001", name: "DSA" },

  // Design & Marketing
  "ui/ux design": { id: "CRS-UI-001", name: "UI/UX" },
  "ui/ux": { id: "CRS-UI-001", name: "UI/UX" },
  "ui/ux designing": { id: "CRS-UI-001", name: "UI/UX" },
  "graphic designing": { id: "CRS-GRA-001", name: "Graphic Designing" },
  "figma": { id: "CRS-FIG-001", name: "Figma" },
  "canva": { id: "CRS-CAN-001", name: "Canva" },
  "digital marketing": { id: "CRS-DIG-001", name: "Digital marketing" },

  // Enterprise & Automation
  "salesforce crm": { id: "CRS-SAL-001", name: "Salesforce" },
  "salesforce": { id: "CRS-SAL-001", name: "Salesforce" },
  "microsoft power automate": { id: "CRS-POW-002", name: "power Automation" },
  "power automate": { id: "CRS-POW-002", name: "power Automation" },
  "power apps": { id: "CRS-POW-003", name: "Power apps" },
  "sharepoint": { id: "CRS-SHA-001", name: "SharePoint" },
  "servicenow": { id: "CRS-SER-001", name: "Servicenow" },
  "rpa": { id: "CRS-RPA-001", name: "RPA" },

  // Communication & Study Abroad
  "spoken english": { id: "CRS-BUS-001", name: "Business Communication" },
  "business communication": { id: "CRS-BUS-001", name: "Business Communication" },
  "ielts": { id: "CRS-IEL-001", name: "IELTS" },
  "toefl": { id: "CRS-TOE-001", name: "TOEFL" },
  "pte": { id: "CRS-PTE-001", name: "PTE" },
  "oet": { id: "CRS-OET-001", name: "OET" },
  "german": { id: "CRS-GER-001", name: "German" },
  "french": { id: "CRS-FRE-001", name: "French" },
  "spanish": { id: "CRS-SPA-001", name: "Spanish" },
  "japanese": { id: "CRS-JAP-001", name: "Japanese" },
  "korean": { id: "CRS-KOR-001", name: "Korean" },

  // AI & Emerging
  "agentic ai": { id: "CRS-AGE-001", name: "Agentic AI" },
  "gen ai": { id: "CRS-GEN-001", name: "GEN AI" },
  "aiml": { id: "CRS-AIM-001", name: "AIML" },
};

export function normalizeCourseName(courseName) {
  return String(courseName || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function getWebsiteCourseAlias(courseName) {
  if (!courseName) return null;
  const normalized = normalizeCourseName(courseName);

  // Direct lookup
  if (WEBSITE_TO_EXTERNAL_COURSE[normalized]) {
    return WEBSITE_TO_EXTERNAL_COURSE[normalized];
  }

  // Lookup with "fullstack" converted to "full stack" or vice versa
  const withFullStack = normalized.replace(/fullstack/g, "full stack");
  if (WEBSITE_TO_EXTERNAL_COURSE[withFullStack]) {
    return WEBSITE_TO_EXTERNAL_COURSE[withFullStack];
  }
  const withFullstack = normalized.replace(/full\s+stack/g, "fullstack");
  if (WEBSITE_TO_EXTERNAL_COURSE[withFullstack]) {
    return WEBSITE_TO_EXTERNAL_COURSE[withFullstack];
  }

  // Lookup stripping trailing "development", "training", "course"
  const stripped = normalized.replace(/\s+(development|training|course|fundamentals)$/i, "").trim();
  if (WEBSITE_TO_EXTERNAL_COURSE[stripped]) {
    return WEBSITE_TO_EXTERNAL_COURSE[stripped];
  }

  return null;
}

export function resolveExternalCourseName(courseName) {
  return getWebsiteCourseAlias(courseName)?.name || normalizeCourseName(courseName);
}

export function findExternalCourse(courses, courseName) {
  if (!courseName) return null;

  const alias = getWebsiteCourseAlias(courseName);
  if (alias) return alias;

  if (!Array.isArray(courses) || courses.length === 0) return null;

  const resolvedName = resolveExternalCourseName(courseName);
  const originalKey = normalizeCourseName(courseName);

  return (
    courses.find((item) => {
      const name = (typeof item === "string" ? item : item?.name || "").toLowerCase().trim();
      return name === originalKey || name === resolvedName;
    }) || null
  );
}

export function formatEnrollmentError(message) {
  const text = String(message || "").trim();
  if (!text || text === "Failed to submit enquiry") {
    return "Failed to submit enquiry. Please try again later.";
  }
  if (text.toLowerCase().includes("duplicate key")) {
    return "You have already submitted an enquiry for this course. Our team will contact you soon.";
  }
  return text;
}
