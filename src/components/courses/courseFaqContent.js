/**
 * Course-specific FAQ + overview copy for catalogue courses that do not have a
 * hand-written curriculum. Wording is driven by the course title, its listed
 * topics (highlights) and its category — so no two courses share identical
 * answers.
 *
 * Rules: no fees, no job/salary guarantees, no invented batch timings,
 * class mode or internship promises.
 */

const CATEGORY_CONTEXT = {
  Development: {
    audience:
      "students, graduates, job seekers and working professionals who want to build web or application development skills",
    prerequisite:
      "Basic computer literacy is enough to begin; familiarity with HTML, CSS or any programming language helps but our team can suggest a starting point if you are new to coding.",
    practice:
      "You build working screens, APIs and small applications step by step, with mentor feedback on your code.",
    pairsWith:
      "Learners often combine it with a database course such as MySQL or MongoDB, or with DSA for coding-round practice.",
    summary:
      "It focuses on writing, running and debugging real application code rather than only watching demonstrations.",
  },
  Cloud: {
    audience:
      "learners and IT professionals who want to work with cloud platforms, deployment and automation tools",
    prerequisite:
      "Basic knowledge of networking, operating systems or any programming language helps. Complete beginners can enquire about a suitable starting point.",
    practice:
      "Training is lab-oriented: you create, configure and manage cloud or DevOps resources yourself under mentor guidance.",
    pairsWith:
      "It pairs well with Linux basics, Python scripting or another cloud or DevOps course in the same category.",
    summary:
      "It centres on hands-on configuration, deployment and automation so you understand how services work together.",
  },
  Testing: {
    audience:
      "freshers, manual testers and developers who want to build software testing and test-automation skills",
    prerequisite:
      "No advanced coding is required to start manual testing concepts; automation topics are easier if you know basic programming.",
    practice:
      "You practise writing test cases, finding defects and building automated checks against real web pages.",
    pairsWith:
      "Combine it with Java for Test Automation, Selenium, Playwright or an API-testing topic depending on your target role.",
    summary:
      "It focuses on how testers work in Agile teams: designing tests, reporting defects and automating repeatable checks.",
  },
  Healthcare: {
    audience:
      "graduates and job seekers interested in medical coding, billing and revenue-cycle work",
    prerequisite:
      "A life-science, nursing, pharmacy or related background helps, but confirm eligibility with our team when you enquire.",
    practice:
      "Training uses worked examples and practice exercises so you learn how coding and billing documents are handled.",
    pairsWith:
      "It can be taken alongside communication or spoken-English training to prepare for client-facing work.",
    summary:
      "It explains industry terminology, documentation and the step-by-step workflow used in healthcare billing and coding.",
  },
  CCNA: {
    audience:
      "learners who want a career in networking, network security or ethical hacking",
    prerequisite:
      "Basic computer and internet knowledge is enough to begin; prior networking exposure is useful for the higher-level tracks.",
    practice:
      "You configure devices, simulate networks and run security exercises in a controlled lab environment.",
    pairsWith:
      "It combines well with Linux basics, cloud fundamentals or another security-focused course.",
    summary:
      "It builds a clear understanding of how networks and security controls work, backed by lab practice.",
  },
  "Data Analytics": {
    audience:
      "graduates, analysts and working professionals who want to turn data into reports, dashboards or models",
    prerequisite:
      "Comfort with spreadsheets and basic maths is enough for most courses; Python or SQL knowledge helps for the AI and ML topics.",
    practice:
      "You clean data, build visuals and answer business questions using datasets and guided exercises.",
    pairsWith:
      "Learners commonly pair it with SQL, Python for Data Analysts, Power BI or Tableau.",
    summary:
      "It teaches you to work with data end to end — from preparing it to presenting insights clearly.",
  },
  CRM: {
    audience:
      "graduates and professionals who want to configure and manage customer-relationship software",
    prerequisite:
      "No coding is needed for administration topics; developer topics benefit from basic programming knowledge.",
    practice:
      "You work inside a CRM environment to configure objects, workflows and reports through guided exercises.",
    pairsWith:
      "It pairs with business-analysis skills, Power Automate or a database course.",
    summary:
      "It focuses on configuring, customising and administering CRM platforms the way business teams use them.",
  },
  Automation: {
    audience:
      "professionals and graduates who want to automate repetitive business tasks and approvals",
    prerequisite:
      "Familiarity with Microsoft 365 or everyday business processes is enough to begin.",
    practice:
      "You design flows, connect applications and test automations on realistic business scenarios.",
    pairsWith:
      "It pairs well with SharePoint, Power BI or CRM courses.",
    summary:
      "It shows how to replace manual, repetitive steps with reliable automated workflows.",
  },
  "Programming Languages": {
    audience:
      "beginners and students who want a solid programming foundation before choosing a career track",
    prerequisite:
      "No prior programming is required for the foundation courses; advanced courses expect the earlier level to be complete.",
    practice:
      "You write and run code in every session, solve exercises and build small programs.",
    pairsWith:
      "It leads naturally to a Full Stack, Data, Testing or DSA course.",
    summary:
      "It builds the problem-solving and coding habits you need for interviews and for later specialisation.",
  },
  "UI/UX Design": {
    audience:
      "creative learners, graduates and professionals who want to design interfaces, graphics or marketing visuals",
    prerequisite:
      "No design degree is needed; a laptop and an interest in visual work are enough to start.",
    practice:
      "You design layouts, prototypes or visuals by hand and receive feedback on your portfolio-style work.",
    pairsWith:
      "It pairs with front-end development or digital marketing courses.",
    summary:
      "It teaches design principles and the tools used to turn ideas into polished, usable visuals.",
  },
  "Data Engineering": {
    audience:
      "learners with SQL or programming basics who want to build and manage data pipelines on cloud platforms",
    prerequisite:
      "Working knowledge of SQL and basic Python or another programming language is recommended before you start.",
    practice:
      "You build pipelines, load and transform data and monitor jobs in guided cloud labs.",
    pairsWith:
      "Learners often add a database course, Python, or a cloud fundamentals course.",
    summary:
      "It covers how data is collected, moved, transformed and stored for analytics at scale.",
  },
  Database: {
    audience:
      "students, developers and analysts who need to store, query and manage data",
    prerequisite:
      "No prior database experience is required; basic computer knowledge is enough.",
    practice:
      "You design schemas, write queries and manage data directly in a live database.",
    pairsWith:
      "It supports Full Stack, Data Analytics and Data Engineering learning paths.",
    summary:
      "It builds confidence in designing databases and writing efficient queries.",
  },
  "Digital Marketing": {
    audience:
      "graduates, business owners and professionals who want to promote brands and generate leads online",
    prerequisite:
      "No technical background is needed; basic familiarity with social media and the web is enough.",
    practice:
      "You plan campaigns, create content and review performance reports using practical exercises.",
    pairsWith:
      "It pairs with graphic design or Canva, and with communication skills courses.",
    summary:
      "It covers planning, running and measuring online campaigns step by step.",
  },
  Languages: {
    audience:
      "students, job seekers and working professionals who want clearer English communication or exam preparation",
    prerequisite:
      "A basic reading level is enough to start; our team can place you at a suitable level when you enquire.",
    practice:
      "Sessions rely on speaking practice, listening tasks and feedback rather than lectures alone.",
    pairsWith:
      "It supports interview preparation and corporate communication skills.",
    summary:
      "It builds speaking, listening, reading and writing skills through regular practice.",
  },
};

const FALLBACK_CONTEXT = {
  audience:
    "freshers, job seekers and working professionals who want practical skills in this topic",
  prerequisite:
    "Prerequisites depend on your background — confirm the right starting point with our team when you enquire.",
  practice:
    "Training emphasises guided practice and project-style work so you apply concepts beyond theory.",
  pairsWith: "Our team can suggest related courses that complement it.",
  summary:
    "It emphasises practical exercises over theory so you can apply what you learn.",
};

export function getCategoryContext(category) {
  return CATEGORY_CONTEXT[category] || FALLBACK_CONTEXT;
}

function joinList(items = []) {
  const list = items.filter(Boolean);
  if (list.length <= 1) return list.join("");
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

export function buildCourseFaqs({ title, category, duration, highlights = [] }) {
  const ctx = getCategoryContext(category);
  const topics = highlights.slice(0, 6);

  const learnAnswer = topics.length
    ? `${title} covers ${joinList(topics)}. The module list on this page shows the course outline, and our team can walk you through it when you enquire.`
    : `${title} follows the module list shown on this page, moving from setup and fundamentals to practical exercises and a final project or portfolio piece.`;

  const durationAnswer = duration
    ? `${title} is listed at about ${duration}. The exact schedule, class mode and batch timings can change, so confirm them when you enquire. Use Enroll now or Get Brochure on this page and our team will share the current options.`
    : `Duration and schedule depend on the batch. Use Enroll now or Get Brochure on this page and our team will share the current batch options, class mode and timings for ${title}.`;

  return [
    {
      question: `Who should join the ${title} course?`,
      answer: `${title} is meant for ${ctx.audience}. If you are unsure whether it matches your background, ask our team for a short counselling call before you decide.`,
    },
    {
      question: `What do I need to know before starting ${title}?`,
      answer: ctx.prerequisite,
    },
    {
      question: `What will I learn in ${title}?`,
      answer: learnAnswer,
    },
    {
      question: `How is ${title} taught at Jobzenter?`,
      answer: `${ctx.practice} ${ctx.summary}`,
    },
    {
      question: `What career support comes with ${title}?`,
      answer: `Jobzenter's Career Lab offers resume building, interview preparation and mock interviews, and placement assistance such as referrals is provided when suitable openings are available. A job, company or salary is not guaranteed. ${ctx.pairsWith}`,
    },
    {
      question: `How long is ${title} and how do I join a batch?`,
      answer: durationAnswer,
    },
  ];
}

export function buildCourseOverview({ title, category, description }) {
  const ctx = getCategoryContext(category);
  return {
    content1: description,
    content2: `${title} is designed for ${ctx.audience}. ${ctx.summary} Career Lab support for resumes, interviews and mock rounds is available alongside the course.`,
  };
}
