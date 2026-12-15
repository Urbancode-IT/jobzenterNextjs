/**
 * Course category pages — Urbancode-style `/courses/{slug}` listings.
 * `filterKey` maps to `course.category` in coursesData.
 */
const courseCategories = [
  {
    slug: "fullstack-development",
    title: "Fullstack Development",
    filterKey: "Development",
    tagline:
      "Learn modern web stacks with projects you can show in interviews.",
    desc: "Full Stack Development courses in Pallikaranai, Chennai at Jobzenter. Browse MERN, Java, Python and related paths with mentor support and placement assistance — enquire for current batches.",
    img: "/courses/showcase/Full stack development.jpg",
    faqs: [
      {
        question: "What makes MERN Stack training highly effective for landing full-stack developer jobs?",
        answer:
          "A structured MERN Stack course focuses on React, Node.js, Express, and MongoDB, teaching you how to build responsive, real-time database-driven web applications. With hands-on mentorship, project-style practice and Career Lab guidance, freshers and working professionals can build a portfolio for full-stack developer interviews. Hiring outcomes are not guaranteed.",
      },
      {
        question: "Why is Next.js preferred over standard React for modern full-stack web development?",
        answer:
          "Next.js brings Server-Side Rendering (SSR), Static Site Generation (SSG), and API routes built-in, offering superior performance, faster loading times, and excellent SEO capabilities out of the box. Our full-stack programme includes modern React frameworks so you master enterprise-ready skills.",
      },
      {
        question: "What are the core differences between MEAN Stack and MERN Stack, and which one is more in demand?",
        answer:
          "MEAN stack uses Angular for the frontend, whereas MERN stack uses React. MERN is currently more in demand for startup and medium-sized enterprise roles due to React's flexibility and community support, while MEAN remains popular in legacy enterprise environments. Jobzenter lists courses for both architectures, so you can compare them before you enquire.",
      },
      {
        question: "How can I start learning Full Stack Web Development as a complete beginner?",
        answer:
          "Start with HTML5, CSS3, and JavaScript basics, then progress to frontend libraries like React, followed by backend environments like Node.js/Express, and database management (SQL/NoSQL). Our programmes are designed for beginners, with step-by-step guidance and placement support.",
      },
    ],
  },
  {
    slug: "software-testing",
    title: "Software Testing",
    filterKey: "Testing",
    tagline:
      "Build QA and automation skills with practical lab work.",
    desc: "Software Testing courses in Pallikaranai, Chennai — Selenium, Playwright and related programmes for freshers and testers, with interview readiness and placement assistance.",
    img: "/courses/showcase/Software Testing.jpg",
    faqs: [
      {
        question: "What skills do I need to start a career in software testing?",
        answer:
          "Begin with software development life cycle basics, test case design, and bug reporting. Then move into automation with Java/Selenium or Playwright, plus API testing and CI/CD awareness for Agile teams.",
      },
      {
        question: "Is Selenium still relevant compared to Playwright?",
        answer:
          "Yes. Selenium remains widely used in enterprise QA, while Playwright is growing fast for modern web apps. Learning both strengthens your profile for automation roles.",
      },
      {
        question: "Do you cover manual testing as well as automation?",
        answer:
          "Yes. Our testing track builds a strong manual QA foundation before advancing into automation frameworks, so you understand what to automate and why.",
      },
    ],
  },
  {
    slug: "cloud-and-devops",
    title: "Cloud & DevOps",
    filterKey: "Cloud",
    tagline:
      "Upskill in AWS, Azure, GCP and DevOps tooling with hands-on labs.",
    desc: "Cloud Computing & DevOps courses in Pallikaranai, Chennai at Jobzenter — cloud platforms, containers and CI/CD practice with mentor support. Confirm certification track when you enquire.",
    img: "/courses/showcase/Cloud-DevOps.jpg",
    faqs: [
      {
        question: "Which cloud platform should I learn first?",
        answer:
          "AWS is the most widely demanded starting point. After core cloud concepts, you can expand into Azure or GCP and DevOps tools like Docker, Kubernetes, and CI/CD.",
      },
      {
        question: "What is the difference between Cloud and DevOps?",
        answer:
          "Cloud focuses on infrastructure and services (compute, storage, networking). DevOps focuses on automating build, test, and deploy workflows. Together they enable reliable, scalable delivery.",
      },
      {
        question: "Are these courses suitable for beginners?",
        answer:
          "Yes. We start from cloud fundamentals and progress to containers, orchestration, and pipeline automation with hands-on labs.",
      },
    ],
  },
  {
    slug: "programming-languages",
    title: "Programming Languages",
    filterKey: "Programming Languages",
    desc: "Build a strong coding foundation with our core programming language courses. Master C, C++, Java, and Python through hands-on logic building and software development.",
    img: "/courses/showcase/Programming Languages.png",
    faqs: [
      {
        question: "Which programming language should a beginner learn first?",
        answer:
          "C builds strong fundamentals in logic and memory. Python is also beginner-friendly for apps and data. We help you choose based on your career goal.",
      },
      {
        question: "Will I build real programmes in these courses?",
        answer:
          "Yes. Each language track emphasises hands-on exercises, logic building, and mini projects so you can write and debug real code confidently.",
      },
    ],
  },
  {
    slug: "ui-ux-designing",
    title: "UI/UX Designing",
    filterKey: "UI/UX Design",
    desc: "Design seamless digital experiences with our professional UI/UX Design training. Master Figma, wireframing, user research, and prototyping to build user-centric applications.",
    img: "/courses/showcase/UIUX_Designing.jpg",
    faqs: [
      {
        question: "Do I need coding knowledge for UI/UX?",
        answer:
          "No. UI/UX focuses on research, wireframes, visual design, and prototyping in tools like Figma. Basic web awareness helps during developer handoff.",
      },
      {
        question: "Will I create a portfolio?",
        answer:
          "Yes. You work on case-study style projects you can showcase in interviews for product design and UI/UX roles.",
      },
    ],
  },
  {
    slug: "ai-and-data-science",
    title: "AI and Data Science",
    filterKey: "Data Analytics",
    desc: "AI and Data Science courses in Pallikaranai, Chennai — analytics, Power BI, AI/ML and related tools with project practice and placement assistance. Confirm syllabus when you enquire.",
    img: "/courses/showcase/AI and Data Science.jpg",
    faqs: [
      {
        question: "What is the difference between Data Analytics and Data Science?",
        answer:
          "Data Analytics focuses on analysing and visualising existing data for decisions. Data Science / AI goes further into modelling, prediction, and machine learning.",
      },
      {
        question: "Do I need strong maths to start?",
        answer:
          "Basic statistics helps. We teach practical Python, Excel, SQL, and Power BI first so you can grow into advanced analytics step by step.",
      },
    ],
  },
  {
    slug: "data-engineering",
    title: "Data Engineering",
    filterKey: "Data Engineering",
    desc: "Learn to architect scalable data pipelines. Our Data Engineering courses cover big data frameworks, Hadoop, Spark, and cloud solutions for modern data ecosystems.",
    img: "/courses/showcase/Data engineering.jpg",
    faqs: [
      {
        question: "How is Data Engineering different from Data Analytics?",
        answer:
          "Data Engineers build and maintain pipelines that move and prepare data. Analysts use that data for insights and dashboards.",
      },
      {
        question: "Is SQL required?",
        answer:
          "Yes—SQL is essential. We also cover pipeline concepts, Spark basics, and cloud data patterns used in modern data teams.",
      },
    ],
  },
  {
    slug: "database",
    title: "Database",
    filterKey: "Database",
    desc: "Master database management systems. Learn SQL, PostgreSQL, and NoSQL architecture to efficiently design, query, and manage complex enterprise data structures.",
    img: "/courses/showcase/Database.jpg",
    faqs: [
      {
        question: "Should I learn SQL or NoSQL first?",
        answer:
          "Start with SQL and relational design. Then learn NoSQL document models so you know when each approach fits a product.",
      },
      {
        question: "Is this useful for developers and analysts?",
        answer:
          "Yes. Database skills are core for backend developers, full-stack engineers, and data professionals alike.",
      },
    ],
  },
  {
    slug: "cybersecurity-and-networking",
    title: "Cybersecurity & Networking",
    filterKey: "CCNA",
    desc: "Protect digital assets with our Cybersecurity & Networking training. Learn ethical hacking, network protocols, and security practices to defend against cyber threats.",
    img: "/courses/showcase/Cybersecurity-Networking.jpg",
    faqs: [
      {
        question: "What roles can I pursue after cybersecurity training?",
        answer:
          "Common paths include Security Analyst, Network Engineer, SOC roles, and Ethical Hacker / Penetration Tester depending on your specialisation.",
      },
      {
        question: "Do I need CCNA before Ethical Hacking?",
        answer:
          "Networking fundamentals help a lot. You can start either track; we recommend building network basics early for stronger security skills.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    filterKey: "Digital Marketing",
    desc: "Dominate the digital space with our comprehensive Digital Marketing courses. Master SEO, SEM, social media management, and analytics to drive exponential business growth.",
    img: "/courses/showcase/Digital marketing.jpg",
    faqs: [
      {
        question: "Is digital marketing suitable for non-technical learners?",
        answer:
          "Yes. The track covers SEO, ads, social media, and analytics with practical campaigns—no software engineering background required.",
      },
      {
        question: "Will I learn paid ads and SEO together?",
        answer:
          "Yes. You learn organic (SEO) and paid (SEM/social ads) strategies, plus how to measure results with analytics.",
      },
    ],
  },
  {
    slug: "crm",
    title: "CRM",
    filterKey: "CRM",
    desc: "Optimize client relationships with professional CRM training. Learn Salesforce and other top platforms to automate sales workflows and manage customer data effectively.",
    img: "/courses/showcase/CRM.jpg",
    faqs: [
      {
        question: "Do I need coding for Salesforce CRM?",
        answer:
          "No for the admin/sales-cloud track. You learn configuration, pipelines, automation flows, and reporting used by CRM professionals.",
      },
      {
        question: "What jobs use CRM skills?",
        answer:
          "Salesforce Admin, CRM Executive, Sales Operations, and Business Analyst roles commonly require strong CRM platform skills.",
      },
    ],
  },
  {
    slug: "automation",
    title: "Automation",
    filterKey: "Automation",
    desc: "Master Automation with Jobzenter. Learn to build intelligent bots and streamline business workflows using top Automation tools like Power Automate.",
    img: "/courses/showcase/Automation.jpg",
    faqs: [
      {
        question: "Is this the same as test automation?",
        answer:
          "No. This category focuses on business process automation (like Power Automate), not Selenium/Playwright test automation.",
      },
      {
        question: "Who should join this course?",
        answer:
          "Operations professionals, analysts, and citizen developers who want to automate approvals, notifications, and repetitive office workflows.",
      },
    ],
  },
  {
    slug: "spoken-languages",
    title: "Languages",
    filterKey: "Languages",
    desc: "Build strong communication skills with Spoken English, English Language, Corporate Communication, and IELTS General Training.",
    img: "/courses/showcase/Languages.jpg",
    faqs: [
      {
        question: "Which language course should I choose?",
        answer:
          "Start with Spoken English or English Language for fluency. Corporate Communication suits professionals. Choose IELTS General Training for study-abroad or immigration goals.",
      },
      {
        question: "Do you provide mock tests?",
        answer:
          "Yes. Practice tests and feedback sessions are part of the exam preparation tracks.",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    filterKey: "Healthcare",
    desc: "Start a healthcare IT career with Medical Coding and Medical Billing training focused on industry standards and job-ready practice.",
    img: "",
    faqs: [
      {
        question: "What is the difference between Medical Coding and Medical Billing?",
        answer:
          "Medical Coding assigns standard codes to diagnoses and procedures. Medical Billing uses those codes to create and manage insurance claims and reimbursements.",
      },
      {
        question: "Are these courses suitable for non-IT graduates?",
        answer:
          "Yes. Many learners come from life sciences or commerce backgrounds and move into healthcare revenue-cycle roles.",
      },
    ],
  },
];

/** The 13 Urbancode-aligned catalogue categories (excludes Jobzenter-only Healthcare). */
export const URBANCODE_CATEGORY_SLUGS = [
  "fullstack-development",
  "software-testing",
  "cloud-and-devops",
  "programming-languages",
  "ui-ux-designing",
  "ai-and-data-science",
  "data-engineering",
  "database",
  "cybersecurity-and-networking",
  "digital-marketing",
  "crm",
  "automation",
  "spoken-languages",
];

export function getCategoryBySlug(slug) {
  return courseCategories.find((c) => c.slug === slug) || null;
}

export function getCategoryByFilterKey(filterKey) {
  return courseCategories.find((c) => c.filterKey === filterKey) || null;
}

export function getUrbancodeCategories() {
  return URBANCODE_CATEGORY_SLUGS.map((slug) => getCategoryBySlug(slug)).filter(Boolean);
}

export default courseCategories;
