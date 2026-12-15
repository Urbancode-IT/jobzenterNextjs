import { createCourse } from "./courseFactory";

/**
 * Urbancode-aligned catalogue additions / replacements.
 * https://www.urbancode.in/courses-categories
 *
 * Flagship courses with rich curricula (MERN, MEAN, Java FS, Python FS,
 * React Native, testing suite, AWS/Azure/GCP, CCNA tracks, Power BI, etc.)
 * remain in coursesData.js and are kept via slug allow-list there.
 */
const alignedCourses = [
  // ——— Fullstack Development (extras beyond existing flagship courses) ———
  createCourse({
    id: 101,
    title: "AI Software Engineering",
    slug: "ai-software-engineering",
    category: "Development",
    description:
      "Become a job-ready AI Software Engineer. Master frontend, backend, MongoDB, JWT auth, payments, AWS deployment, and React Native mobile apps across a structured fullstack program.",
    img: "/courses/cards/ai-software-engineering.png",
    duration: "6 months",
    isNew: true,
    students: "18",
    rating: "4.9",
    highlights: ["LLM APIs", "Prompt engineering", "AI tooling", "System design", "Testing", "Deployment"],
  }),
  createCourse({
    id: 102,
    title: "AI Powered Fullstack",
    slug: "ai-powered-fullstack",
    category: "Development",
    description:
      "Master modern fullstack development with HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, deployment, and AI-assisted workflows using tools like ChatGPT, GitHub Copilot, Cursor, and v0.",
    img: "/courses/cards/ai-powered-fullstack.png",
    duration: "3 months",
    isNew: true,
    students: "10",
    rating: "4.9",
    highlights: ["React", "Node.js", "GenAI tools", "APIs", "MongoDB", "Deployment"],
  }),
  createCourse({
    id: 103,
    title: "Angular",
    slug: "angular-development",
    category: "Development",
    description:
      "Elevate your front-end web development skills with complete Angular training. Master TypeScript, components, and real-world project deployment.",
    img: "/courses/cards/angular.jpg",
    duration: "3 months",
    students: "800",
    highlights: ["Components", "RxJS", "Routing", "Forms", "Services", "Testing"],
  }),
  createCourse({
    id: 104,
    title: "Microsoft SharePoint",
    slug: "microsoft-sharepoint",
    category: "Development",
    description:
      "Master enterprise content management with Microsoft SharePoint. Learn to build modern sites, manage metadata, develop custom SPFx web parts, and automate workflows with Power Automate.",
    img: "/courses/cards/sharepoint.png",
    duration: "3 months",
    students: "350",
    highlights: ["Sites & libraries", "Lists", "Permissions", "Power Platform", "Workflows", "Admin basics"],
  }),
  createCourse({
    id: 105,
    title: "React.js",
    slug: "react-js-development",
    category: "Development",
    description:
      "Master React.js from scratch. Build dynamic, high-performance web applications using modern hooks, Redux, and Context API.",
    img: "/courses/cards/react-js.jpg",
    duration: "3 months",
    students: "2100",
    rating: "4.9",
    highlights: ["Hooks", "Components", "Router", "State", "API integration", "Deployment"],
  }),
  createCourse({
    id: 106,
    title: "Next.js Development",
    slug: "nextjs-development",
    category: "Development",
    description:
      "Build blazing-fast, SEO-friendly web apps with Next.js. Master Server-Side Rendering (SSR), API routes, and modern React patterns.",
    img: "/courses/cards/nextjs-development.png",
    duration: "3 months",
    isNew: true,
    students: "640",
    rating: "4.9",
    highlights: ["App Router", "SSR/SSG", "Server Components", "API routes", "Caching", "Deployment"],
  }),

  // ——— Cloud & DevOps (extras) ———
  createCourse({
    id: 110,
    title: "DevOps",
    slug: "devops",
    category: "Cloud",
    description:
      "Learn DevOps culture and tooling—Git, CI/CD, containers, and infrastructure automation for reliable software delivery.",
    img: "/courses/cards/devops.png",
    duration: "4 months",
    students: "980",
    highlights: ["Git", "CI/CD", "Docker", "Jenkins", "Monitoring", "IaC intro"],
  }),
  createCourse({
    id: 111,
    title: "Kubernetes",
    slug: "kubernetes",
    category: "Cloud",
    description:
      "Deploy and scale containerised apps with Kubernetes—pods, services, deployments, and cluster essentials.",
    img: "/courses/cards/kubernetes.png",
    duration: "3 months",
    students: "720",
    highlights: ["Pods", "Deployments", "Services", "Ingress", "Scaling", "Helm intro"],
  }),
  createCourse({
    id: 112,
    title: "Jenkins",
    slug: "jenkins",
    category: "Cloud",
    description:
      "Automate builds and deployments with Jenkins pipelines, integrations, and CI/CD best practices.",
    img: "/courses/cards/jenkins.png",
    duration: "2 months",
    students: "540",
    highlights: ["Pipelines", "Jobs", "Plugins", "GitHub integration", "Artifacts", "Best practices"],
  }),
  createCourse({
    id: 113,
    title: "Terraform",
    slug: "terraform",
    category: "Cloud",
    description:
      "Manage cloud infrastructure as code with Terraform—providers, modules, state, and real AWS/Azure labs.",
    img: "/courses/cards/terraform.png",
    duration: "2 months",
    students: "480",
    highlights: ["HCL", "Providers", "Modules", "State", "Workspaces", "Cloud labs"],
  }),

  // ——— Programming Languages ———
  createCourse({
    id: 120,
    title: "Core Java",
    slug: "core-java",
    category: "Programming Languages",
    description:
      "Build a strong Java foundation—OOP, collections, exceptions, and core APIs for software development careers.",
    img: "/courses/cards/core-java.jpg",
    students: "1600",
    highlights: ["OOP", "Collections", "Exceptions", "I/O", "Multithreading intro", "Projects"],
  }),
  createCourse({
    id: 121,
    title: "Advanced Java",
    slug: "advanced-java",
    category: "Programming Languages",
    description:
      "Advance into JDBC, servlets, JSP, and enterprise Java patterns used in backend application development.",
    img: "/courses/cards/java.png",
    students: "900",
    highlights: ["JDBC", "Servlets", "JSP", "Maven", "Design patterns", "APIs"],
  }),
  createCourse({
    id: 122,
    title: "Core Python",
    slug: "core-python",
    category: "Programming Languages",
    description:
      "Learn Python from scratch—syntax, data structures, functions, OOP, and practical scripting for beginners.",
    img: "/courses/cards/core-python.png",
    students: "2200",
    highlights: ["Syntax", "Data structures", "Functions", "OOP", "Modules", "Projects"],
  }),
  createCourse({
    id: 123,
    title: "Advanced Python",
    slug: "advanced-python",
    category: "Programming Languages",
    description:
      "Deepen Python skills with advanced OOP, decorators, concurrency, packaging, and real-world application patterns.",
    img: "/courses/cards/advanced-python.png",
    students: "780",
    highlights: ["Decorators", "Generators", "Concurrency", "Packaging", "Testing", "Architecture"],
  }),
  createCourse({
    id: 124,
    title: "C and C++ Programming",
    slug: "c-and-cpp-programming",
    category: "Programming Languages",
    description:
      "Master C and C++ for logic building, memory management, OOP in C++, and strong programming fundamentals.",
    img: "/courses/cards/c-cpp.png",
    students: "1100",
    highlights: ["C basics", "Pointers", "OOP in C++", "STL intro", "Problem solving", "Projects"],
  }),
  createCourse({
    id: 125,
    title: "Data Structures and Algorithms (DSA)",
    slug: "dsa",
    category: "Programming Languages",
    description:
      "Crack interviews with DSA—arrays, linked lists, trees, graphs, sorting, searching, and complexity analysis.",
    img: "/courses/cards/dsa.png",
    students: "1900",
    rating: "4.9",
    highlights: ["Arrays", "Linked lists", "Trees", "Graphs", "Sorting", "Complexity"],
  }),
  createCourse({
    id: 126,
    title: "HTML and CSS",
    slug: "html-and-css",
    category: "Programming Languages",
    description:
      "Build responsive web pages with modern HTML5 and CSS3—layouts, Flexbox, Grid, and responsive design.",
    img: "/courses/cards/html-and-css.png",
    students: "2500",
    highlights: ["HTML5", "CSS3", "Flexbox", "Grid", "Responsive design", "Accessibility"],
  }),

  // ——— UI/UX Designing ———
  createCourse({
    id: 130,
    title: "Figma",
    slug: "figma",
    category: "UI/UX Design",
    description:
      "Design interfaces in Figma—components, auto-layout, prototyping, and developer handoff for product teams.",
    img: "/courses/cards/figma.png",
    students: "950",
    highlights: ["Frames", "Components", "Auto-layout", "Prototyping", "Design systems", "Handoff"],
  }),
  createCourse({
    id: 131,
    title: "Photoshop",
    slug: "photoshop",
    category: "UI/UX Design",
    description:
      "Learn Adobe Photoshop for digital design—layers, retouching, compositing, and creative asset production.",
    img: "/courses/cards/photoshop.png",
    students: "700",
    highlights: ["Layers", "Masks", "Retouching", "Typography", "Exports", "Creative projects"],
  }),
  createCourse({
    id: 132,
    title: "Graphic Design",
    slug: "graphic-design",
    category: "UI/UX Design",
    description:
      "Build graphic design fundamentals—visual hierarchy, branding assets, layouts, and portfolio-ready creatives.",
    img: "/courses/cards/graphic-design.png",
    students: "620",
    highlights: ["Visual hierarchy", "Colour", "Typography", "Branding", "Layouts", "Portfolio"],
  }),
  createCourse({
    id: 133,
    title: "Canva",
    slug: "canva",
    category: "UI/UX Design",
    description:
      "Create marketing and social creatives fast with Canva—templates, brand kits, and multi-format design.",
    img: "/courses/cards/canva.png",
    students: "880",
    highlights: ["Templates", "Brand kit", "Social posts", "Presentations", "Print assets", "Collaboration"],
  }),

  // ——— AI and Data Science ———
  createCourse({
    id: 140,
    title: "Data Analytics",
    slug: "data-analytics",
    category: "Data Analytics",
    description:
      "Data Analytics training in Chennai at Jobzenter — practical tools, project practice and placement assistance pathways. Enquire for syllabus and batches.",
    img: "/courses/cards/data-analytics.png",
    students: "1400",
    duration: "4 months",
    highlights: ["Excel", "SQL", "Python basics", "Visualisation", "Dashboards", "Storytelling"],
  }),
  createCourse({
    id: 141,
    title: "AI and ML",
    slug: "ai-and-ml",
    category: "Data Analytics",
    description:
      "Learn Artificial Intelligence and Machine Learning—supervised/unsupervised models, evaluation, and projects.",
    img: "/courses/cards/python-aiml.png",
    students: "1100",
    duration: "5 months",
    isNew: true,
    highlights: ["ML algorithms", "Feature engineering", "Model evaluation", "Python", "Projects", "Deployment intro"],
  }),
  createCourse({
    id: 142,
    title: "Gen AI",
    slug: "gen-ai",
    category: "Data Analytics",
    description:
      "Master Generative AI—LLMs, prompt engineering, RAG basics, and building AI-powered application workflows.",
    img: "/courses/cards/gen-ai.png",
    students: "860",
    isNew: true,
    duration: "3 months",
    rating: "4.9",
    highlights: ["LLMs", "Prompting", "RAG intro", "AI apps", "Ethics", "Use cases"],
  }),
  createCourse({
    id: 143,
    title: "Python for Data Analyst",
    slug: "python-for-data-analyst",
    category: "Data Analytics",
    description:
      "Use Python for analytics—pandas, data cleaning, visualisation, and end-to-end analyst workflows.",
    img: "/courses/cards/python-data-analyst.jpg",
    students: "1300",
    highlights: ["pandas", "NumPy", "Cleaning", "EDA", "Visualisation", "Reporting"],
  }),
  createCourse({
    id: 144,
    title: "Tableau",
    slug: "tableau",
    category: "Data Analytics",
    description:
      "Build interactive Tableau dashboards—data connections, charts, calculated fields, and storytelling.",
    img: "/courses/cards/tableau.png",
    students: "760",
    highlights: ["Connections", "Charts", "Calculations", "Dashboards", "Filters", "Publishing"],
  }),
  createCourse({
    id: 145,
    title: "SAS",
    slug: "sas",
    category: "Data Analytics",
    description:
      "Learn SAS for analytics and reporting—DATA step, PROC, and enterprise analytics workflows.",
    img: "/courses/cards/sas.png",
    students: "410",
    highlights: ["DATA step", "PROC SQL", "Reporting", "Data prep", "Analytics", "Projects"],
  }),
  createCourse({
    id: 146,
    title: "R Programming",
    slug: "r-programming",
    category: "Data Analytics",
    description:
      "Analyse data with R—tidyverse workflows, statistics, visualisation, and reproducible reporting.",
    img: "/courses/cards/r-programming.png",
    students: "520",
    highlights: ["R basics", "tidyverse", "ggplot2", "Statistics", "Reporting", "Projects"],
  }),
  createCourse({
    id: 147,
    title: "Data Analyst with Microsoft Azure",
    slug: "data-analyst-microsoft-azure",
    category: "Data Analytics",
    description:
      "Perform cloud analytics on Azure—data services, pipelines overview, and analyst-ready cloud workflows.",
    img: "/courses/cards/azure.png",
    students: "390",
    highlights: ["Azure data services", "Storage", "Analytics tools", "Dashboards", "Security basics", "Projects"],
  }),

  // ——— Data Engineering ———
  createCourse({
    id: 150,
    title: "Data Engineering with Microsoft Azure",
    slug: "data-engineering-microsoft-azure",
    category: "Data Engineering",
    description:
      "Build Azure data pipelines—ingestion, transformation, and warehouse patterns for modern data platforms.",
    img: "/courses/cards/azure-data-engineering.png",
    students: "450",
    duration: "4 months",
    highlights: ["Azure Data Factory", "Storage", "Spark intro", "Warehousing", "Orchestration", "Monitoring"],
  }),
  createCourse({
    id: 151,
    title: "Data Engineering with GCP",
    slug: "data-engineering-gcp",
    category: "Data Engineering",
    description:
      "Design GCP data pipelines with cloud storage, BigQuery concepts, and scalable data engineering patterns.",
    img: "/courses/cards/gcp-data-engineering.png",
    students: "380",
    duration: "4 months",
    highlights: ["GCS", "BigQuery", "Dataflow intro", "Pipelines", "Scheduling", "Projects"],
  }),

  // ——— Database ———
  createCourse({
    id: 160,
    title: "MongoDB Database",
    slug: "mongodb",
    category: "Database",
    description:
      "Master MongoDB from basics to advanced with real-time projects and hands-on labs. Learn data modeling, indexing, aggregation, and secure deployment.",
    img: "/courses/cards/mongodb.png",
    students: "980",
    highlights: ["Documents", "CRUD", "Aggregation", "Indexes", "Schema design", "Drivers"],
  }),
  createCourse({
    id: 161,
    title: "MSSQL Database",
    slug: "mssql",
    category: "Database",
    description:
      "Become a certified MSSQL Database Administrator. Master complex querying, performance tuning, and enterprise security.",
    img: "/courses/cards/mssql.png",
    students: "870",
    highlights: ["T-SQL", "Joins", "Procedures", "Indexing", "Backup", "Security"],
  }),
  createCourse({
    id: 162,
    title: "MySQL Database",
    slug: "mysql",
    category: "Database",
    description:
      "Master MySQL architecture and advanced querying. Build highly optimized relational database systems for backend careers.",
    img: "/courses/cards/mysql.png",
    students: "1200",
    highlights: ["Schema design", "SQL", "Joins", "Indexes", "Transactions", "Apps"],
  }),
  createCourse({
    id: 163,
    title: "PostgreSQL Database",
    slug: "postgresql",
    category: "Database",
    description:
      "Master PostgreSQL from basics to advanced with hands-on projects, queries, and performance tuning.",
    img: "/courses/cards/postgresql.png",
    students: "910",
    highlights: ["SQL", "Indexes", "JSON", "Transactions", "Performance", "Admin basics"],
  }),

  // ——— Digital Marketing ———
  createCourse({
    id: 170,
    title: "SEO",
    slug: "seo",
    category: "Digital Marketing",
    description:
      "Rank websites with SEO—keyword research, on-page optimisation, technical SEO, and content strategy.",
    img: "/courses/cards/seo.png",
    students: "1050",
    highlights: ["Keywords", "On-page SEO", "Technical SEO", "Content", "Analytics", "Link building intro"],
  }),
  createCourse({
    id: 171,
    title: "Social Media Management",
    slug: "social-media-management",
    category: "Digital Marketing",
    description:
      "Plan and grow social channels—content calendars, community management, and performance reporting.",
    img: "/courses/cards/social-media-management.png",
    students: "820",
    highlights: ["Content planning", "Scheduling", "Community", "Creatives", "Insights", "Campaigns"],
  }),
  createCourse({
    id: 172,
    title: "LinkedIn Marketing and Personal Branding",
    slug: "linkedin-marketing-personal-branding",
    category: "Digital Marketing",
    description:
      "Grow on LinkedIn—personal branding, content strategy, outreach, and B2B marketing tactics.",
    img: "/courses/cards/linkedin-marketing.png",
    students: "560",
    highlights: ["Profile optimisation", "Content", "Networking", "Lead gen", "Analytics", "Brand voice"],
  }),
  createCourse({
    id: 173,
    title: "Meta Campaigns",
    slug: "meta-campaigns",
    category: "Digital Marketing",
    description:
      "Run Meta (Facebook/Instagram) ad campaigns—audiences, creatives, budgets, and conversion optimisation.",
    img: "/courses/cards/meta-campaigns.png",
    students: "690",
    highlights: ["Ad Manager", "Audiences", "Creatives", "Budgeting", "A/B testing", "Reporting"],
  }),

  // ——— CRM (Urbancode-aligned) ———
  createCourse({
    id: 180,
    title: "HubSpot CRM",
    slug: "hubspot-crm",
    category: "CRM",
    description:
      "Manage pipelines with HubSpot CRM—contacts, deals, automation, and sales reporting for growing teams.",
    img: "/courses/cards/hubspot-crm.jpg",
    students: "340",
    highlights: ["Contacts", "Deals", "Pipelines", "Automation", "Email", "Reports"],
  }),
  createCourse({
    id: 181,
    title: "Salesforce Administrator",
    slug: "salesforce-administrator",
    category: "CRM",
    description:
      "Master Salesforce Administration with hands-on training, real-time projects, and expert guidance. Build skills to manage, customize, and optimize Salesforce for any business.",
    img: "/courses/cards/salesforce-administrator.png",
    students: "520",
    duration: "3 months",
    isNew: true,
    highlights: ["Salesforce UI", "Users & profiles", "Sales Cloud", "Flows", "Reports", "Security"],
  }),
  createCourse({
    id: 182,
    title: "Salesforce Developer",
    slug: "salesforce-developer",
    category: "CRM",
    description:
      "Launch your CRM career. Master Salesforce Development, Apex coding, and Lightning components to build enterprise applications.",
    img: "/courses/cards/salesforce-developer.png",
    students: "410",
    duration: "4 months",
    isNew: true,
    highlights: ["Apex", "Triggers", "SOQL", "Lightning Web Components", "APIs", "Deployment"],
  }),

  // ——— Languages (Urbancode-aligned communication tracks + exam extras) ———
  createCourse({
    id: 190,
    title: "IELTS General Training",
    slug: "ielts",
    category: "Languages",
    description:
      "Master IELTS General Training with comprehensive modules covering Listening, Reading, Writing, and Speaking to achieve your target band score.",
    img: "/courses/cards/ielts.png",
    students: "1500",
    highlights: ["Listening", "Reading", "Writing", "Speaking", "Band strategies", "Mock tests"],
  }),
  createCourse({
    id: 191,
    title: "English Language",
    slug: "english-language",
    category: "Languages",
    description:
      "Develop strong communication skills step by step. Each level focuses on building confidence and fluency in everyday English.",
    img: "/courses/cards/english-learning.png",
    students: "1200",
    isNew: true,
    highlights: ["Vocabulary", "Grammar", "Listening", "Speaking", "Reading", "Writing"],
  }),
  createCourse({
    id: 192,
    title: "Corporate Communication",
    slug: "corporate-communication",
    category: "Languages",
    description:
      "Elevate your professional presence. Master corporate writing, high-impact presentations, and executive etiquette.",
    img: "/courses/cards/corporate-communication.png",
    students: "680",
    isNew: true,
    highlights: ["Business writing", "Presentations", "Meetings", "Etiquette", "Email", "Negotiation"],
  }),
  createCourse({
    id: 193,
    title: "Spoken English",
    slug: "spoken-english",
    category: "Languages",
    description:
      "Speak English with confidence. Master pronunciation, engaging fluency, and professional grammar for global career opportunities.",
    img: "/courses/cards/spoken-english.png",
    students: "1400",
    isNew: true,
    highlights: ["Fluency", "Pronunciation", "Conversation", "Interview English", "Meetings", "Confidence"],
  }),
];

export default alignedCourses;
