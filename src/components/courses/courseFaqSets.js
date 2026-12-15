/**
 * Individual course-page FAQs (authored content).
 *
 * Each Jobzenter course is mapped to the closest reference course page. For
 * every reference FAQ about the course topic ("topic" / "why choose"), `items`
 * holds an original Jobzenter question + answer that keeps the reference
 * question's intent. `ref` is the index of that question in the reference
 * page's FAQ list (kept for traceability).
 *
 * The two reference FAQs that depend on live data - "core modules" and
 * "duration and batch schedule" - are generated from the real course data in
 * `src/lib/seo/courseFaqs.js`, so they can never drift from the page.
 *
 * `{place}` is replaced with "Chennai" (Chennai URL) or "Pallikaranai, Chennai"
 * (Pallikaranai URL). No other location text is allowed in this file.
 *
 * Do not add fees, job/salary guarantees, hiring partners, certificates,
 * batch timings or class-mode promises here.
 */

export const COURSE_FAQ_SETS = {
  "ai-software-engineering": {
    "reference": "ai-software-engineering",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "duration-batch",
      "topic"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does the AI Software Engineering program cover?",
        "a": "You work across a web frontend, a backend, MongoDB, JWT authentication, payment flows, AWS deployment, and React Native screens. A JWT is a signed token the API checks so a user stays logged in without a server session. The same track adds LLM APIs, prompt engineering, AI tooling, system design, and testing, then a capstone portfolio project."
      },
      {
        "ref": 1,
        "q": "Is AI Software Engineering a fit if I want web, cloud, and mobile skills together?",
        "a": "The program is aimed at people who want those layers in one track. You practise web screens and APIs, deploy on AWS, and build React Native mobile views, while LLM APIs, prompt engineering, and AI tooling sit inside the same exercises. It is broader than a short workshop on a single library."
      },
      {
        "ref": 2,
        "q": "What kind of portfolio work do learners complete?",
        "a": "The published project is a capstone that joins the pieces you have practised: a frontend, a backend using JWT authentication and payments, MongoDB for data, an AWS deployment, and a React Native screen. You also apply LLM APIs and prompt engineering while you build it, so the portfolio shows both product code and an AI-assisted workflow."
      },
      {
        "ref": 4,
        "q": "Does the program include projects, mentoring, and placement support?",
        "a": "Training is mentor-led, with hands-on exercises and a capstone portfolio project. Career Lab covers resume building, interview preparation, mock interviews, and placement preparation around that project. Jobzenter offers placement assistance and does not guarantee a job; results depend on your work and current openings."
      }
    ]
  },
  "ai-powered-fullstack": {
    "reference": "ai-powered-fullstack",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Who is the AI-Powered Full Stack course in {place} meant for?",
        "a": "It suits freshers and developers who want HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB plus AI-assisted coding. You use GenAI tools named in the course outline, including ChatGPT, GitHub Copilot, Cursor, and v0, while you build APIs and practise deployment. Comfort with basic programming logic helps. The team can advise on a starting point when you enquire."
      },
      {
        "ref": 1,
        "q": "How does AI-Powered Full Stack differ from a classic MERN course?",
        "a": "A classic MERN course stays on MongoDB, Express, React, and Node.js. This path teaches that stack, with HTML, CSS, and JavaScript underneath, then adds AI-assisted workflows. You practise GenAI tools such as ChatGPT, GitHub Copilot, Cursor, and v0 while designing APIs, so the extra skill is using models inside the build, not a different database."
      },
      {
        "ref": 2,
        "q": "Which deployment platforms does the course practise?",
        "a": "You practise deploying the React and Node.js application you build, including the API and MongoDB-backed features. The published outline lists deployment as a skill but does not fix a vendor or host. Ask the team which platforms the current group uses when you enquire."
      }
    ]
  },
  "java-fullstack-development": {
    "reference": "java-full-stack-development",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which backend and frontend technologies does Java Full Stack Development teach?",
        "a": "The modules run from Java syntax, object-oriented design, collections, multithreading, and exceptions through JDBC database connectivity. Enterprise topics introduce Spring, Spring Boot, RESTful web services, and microservices. A named frontend toolkit such as HTML or JavaScript is not listed in the module titles. The team can confirm how the UI layer is taught when you enquire."
      },
      {
        "ref": 1,
        "q": "When is Java Full Stack a better choice than the MERN Stack?",
        "a": "Choose Java when you want a typed language, Spring Boot services, JDBC, and the microservice style common in large enterprise systems. Choose MERN when you want JavaScript across React, Node.js, Express, and MongoDB. Neither path is universally better; it depends on the roles you are aiming at. The team can help you compare a starting point."
      },
      {
        "ref": 2,
        "q": "Are database queries and REST API work included?",
        "a": "Database access is taught through JDBC, so Java code opens a connection and runs SQL against a relational database. Later, Spring Boot and RESTful web services show how to expose that data over HTTP. You also meet Java 8 streams and lambdas, which are often used when shaping results before they leave the API."
      }
    ]
  },
  "mern-stack-development": {
    "reference": "mern-stack",
    "directMatch": true,
    "layout": [
      "why-choose",
      "topic",
      "topic",
      "topic",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Why choose Jobzenter for a MERN Stack course in {place}?",
        "a": "The training is mentor-led and practical. You build React interfaces with hooks and routing, Express and Node.js REST APIs, MongoDB through Mongoose, and JWT authentication, then deploy with environment-based settings. Career Lab adds resume building, mock interviews, and placement preparation. Placement assistance is included and does not guarantee a job."
      },
      {
        "ref": 1,
        "q": "Can freshers and non-IT graduates take the MERN Stack course in {place}?",
        "a": "Freshers and career switchers can join, but HTML, CSS, and JavaScript basics make React and Node.js far easier. Sessions move from the stack layout into components, hooks, React Router, REST design, JWT, and MongoDB. Non-IT learners should expect a steep first few weeks. The team can advise on a starting point when you enquire."
      },
      {
        "ref": 2,
        "q": "What will I build during the MERN Stack training?",
        "a": "You build a React UI with components, useState and useEffect, and React Router, styled with CSS-in-JS. Behind it sits an Express API that does CRUD and checks a JWT, which is a signed token proving who the caller is. MongoDB stores the data through Mongoose schemas. Deployment practice includes cloud hosts such as Heroku and AWS, plus caching and lazy loading."
      },
      {
        "ref": 3,
        "q": "Is placement support available for MERN Stack learners in {place}?",
        "a": "Placement assistance at Jobzenter is preparation, not a promise. For this stack, Career Lab looks at how you present React projects, Express APIs, and MongoDB work through resume building, mock interviews, and interview preparation. It does not guarantee a job or a named employer."
      }
    ]
  },
  "mean-stack-development": {
    "reference": "mean-stack",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "topic",
      "topic"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which technologies does the MEAN Stack course in {place} include?",
        "a": "You learn Angular with TypeScript: modules, components, directives, pipes, services, dependency injection, and the router, plus RxJS for async streams. The server side is Node.js and Express, with Mongoose schemas on MongoDB and authentication. Testing uses Jasmine and Karma, and the later topics include Docker and cloud deployment."
      },
      {
        "ref": 1,
        "q": "How does the MEAN Stack differ from the MERN Stack?",
        "a": "Both stacks use MongoDB, Express, and Node.js. MEAN puts Angular on the frontend: a TypeScript framework with modules, dependency injection, and RxJS. MERN puts React there, a library where you compose components and usually add routing and state tools yourself. Angular tends to suit large structured apps; React leaves more of the architecture to you."
      },
      {
        "ref": 2,
        "q": "Where do MEAN Stack classroom and online batches run?",
        "a": "Jobzenter teaches from its campus in {place}. The course outline does not set classroom versus online delivery, weekdays, or dates. Class mode and batch availability are confirmed when you enquire by phone or the enquiry form."
      },
      {
        "ref": 3,
        "q": "Which backend and API skills does the MEAN Stack course develop?",
        "a": "You write Express APIs on Node.js, add middleware, authentication, and error handling, and shape MongoDB data with Mongoose schemas. The Angular app then performs CRUD against those endpoints, including file uploads, so you see the TypeScript UI and the API working as one system. Validation and error paths are part of that integration."
      },
      {
        "ref": 4,
        "q": "Is career and placement support included with MEAN Stack?",
        "a": "Alongside Angular, Express, and MongoDB practice, Career Lab helps you prepare a resume, rehearse technical interviews, and run mock interviews. Placement assistance is available. It does not guarantee a job; hiring still depends on your projects and the interview itself."
      }
    ]
  },
  "python-fullstack-development": {
    "reference": "python-full-stack",
    "directMatch": true,
    "layout": [
      "topic",
      "why-choose",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which frontend and backend tools does Python Full Stack cover?",
        "a": "Frontend work uses HTML, CSS, and JavaScript, with AJAX and optional integration to React or Vue. The backend centres on Python with Django and Django REST Framework, and Flask is listed as another option. Data work uses PostgreSQL through an ORM, with MySQL and MongoDB also named, and deployment includes Heroku, AWS, and DigitalOcean."
      },
      {
        "ref": 1,
        "q": "Why choose Django with Python over Node.js for full stack work?",
        "a": "Django ships an ORM, an admin site, authentication, and migrations in the framework, so a Python team can stand up a data-heavy site quickly. Node.js with Express is minimal: you pick libraries, and JavaScript runs on both the UI and the API. Django fits when Python and PostgreSQL lead; Node fits when one language across the stack matters more."
      },
      {
        "ref": 2,
        "q": "How beginner-friendly is Python Full Stack for freshers?",
        "a": "Python is a clear first language, and the outline starts with Python basics before Django and PostgreSQL. A full stack still adds HTML, CSS, JavaScript, REST, and deployment, so freshers should plan steady practice. Prior coding is helpful, not a formal gate. The team can advise whether this is the right starting point when you enquire."
      }
    ]
  },
  "dotnet-fullstack-development": {
    "reference": "dotnet-angular",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "topic",
      "topic"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does the .NET Angular course in {place} teach?",
        "a": "You learn C# and ASP.NET Core Web APIs, with dependency injection, middleware, and authentication through Identity and JWT. Data access uses Entity Framework Core on SQL Server, including migrations. The UI side covers HTML, CSS, JavaScript, and Angular talking to those APIs, plus MVC and Razor. Deployment practice includes Azure."
      },
      {
        "ref": 1,
        "q": "Can freshers and career switchers take the .NET Angular course?",
        "a": "Freshers and career switchers can take it if they are ready to learn a typed language. The path moves from web basics and C# into ASP.NET Core, Entity Framework, and SQL Server. You do not need prior .NET experience, but comfort with programming logic and simple data ideas helps a lot. The team can suggest a starting point when you enquire."
      },
      {
        "ref": 2,
        "q": "Are SQL Server and deployment practice part of the .NET Angular course?",
        "a": "SQL Server is central. You connect it with Entity Framework Core, create migrations, seed data, and write queries that the ASP.NET Core API uses. Deployment covers production setup and hosting, including Azure, along with Docker and CI/CD pipelines so the same app can be built and released repeatably."
      },
      {
        "ref": 3,
        "q": "What job roles use C#, ASP.NET Core, and Angular skills?",
        "a": "People with this mix commonly apply for .NET full stack developer, ASP.NET Core Web API developer, and enterprise application developer roles. The work is typical of business systems that need a typed backend and a structured UI. Jobzenter offers placement assistance through Career Lab and does not guarantee a role or an interview."
      },
      {
        "ref": 4,
        "q": "Do weekday and weekend .NET Angular batches run in {place}?",
        "a": "Fixed weekday, weekend, online, or classroom patterns are not published in the course outline. Jobzenter confirms class mode and batch availability for learners in {place} when you enquire by phone or the enquiry form. Ask then, and the team can match what is actually open."
      }
    ]
  },
  "nextjs-development": {
    "reference": "nextjs-development",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "How is Next.js different from using React on its own?",
        "a": "Plain React runs components in the browser and leaves routing, data loading, and search visibility to you. Next.js is a React framework that adds the App Router, Server Components, server-side rendering, static generation, API routes, and caching. You still write React; the framework chooses what renders on the server and what JavaScript the browser receives."
      },
      {
        "ref": 1,
        "q": "Do I practise SSR, SEO metadata, and API integration in Next.js?",
        "a": "Server-side rendering, static generation, Server Components, and API routes are core skills on the outline. Rendering HTML on the server is what makes the apps more SEO-friendly than a browser-only React page. Caching and deployment are included too. A standalone metadata lesson is not named; the team can confirm how page titles and tags are handled when you enquire."
      },
      {
        "ref": 2,
        "q": "Who is the Next.js Development course designed for?",
        "a": "It is aimed at people who already write React and want production patterns: the App Router, server rendering, API routes, and caching. JavaScript beginners will find that pace steep, so a React foundation first is the safer route. Frontend and full-stack learners are the usual fit. The team can advise on your starting point when you enquire."
      }
    ]
  },
  "aws": {
    "reference": "aws",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which AWS services does the Jobzenter AWS course cover?",
        "a": "You work with EC2 and Lambda for compute, S3 for object storage, VPC for private networking, RDS and DynamoDB for databases, and IAM for who can touch each resource. Monitoring uses CloudWatch. The outline also includes load balancing, auto scaling, CloudFormation for infrastructure as code, and security topics such as encryption."
      },
      {
        "ref": 1,
        "q": "Can freshers take the AWS course in {place}?",
        "a": "Freshers can begin if they understand basic ideas like servers, storage, and networks. The first module explains regions, availability zones, and core services before you launch EC2 instances and set up IAM and a VPC. Linux or prior cloud study helps with the labs but is not listed as a requirement. The team can advise on a starting point when you enquire."
      },
      {
        "ref": 2,
        "q": "Can I pair this AWS course with DevOps tools?",
        "a": "This outline already includes operations pieces: CloudWatch alarms, CloudTrail audit logs, Systems Manager, and CloudFormation, which defines infrastructure as code. Kubernetes, Terraform, or a separate DevOps track are not part of this course page. If you want to combine subjects, the team can confirm what else is available when you enquire."
      }
    ]
  },
  "react-fullstack": {
    "reference": "react-native",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What kinds of apps can I build with React Native?",
        "a": "You build cross-platform mobile screens with core components such as Text, View, and Image, laid out in Flexbox and linked with React Navigation. Those screens call HTTP APIs through Axios or Fetch, keep data in Firebase or AsyncStorage, and handle sign-in. The deployment module covers a production build for the Google Play Store and the Apple App Store."
      },
      {
        "ref": 1,
        "q": "Do I need React.js experience before React Native?",
        "a": "React Native uses the same idea as React.js: screens are built from components, and state decides what appears. Knowing props, state, and plain JavaScript makes Flexbox layouts and React Navigation much easier. The course starts with environment setup and core components, so earlier React is a real advantage rather than a written prerequisite. The team can advise if you should study React first."
      },
      {
        "ref": 2,
        "q": "Is React Native taught with Expo or the React Native CLI?",
        "a": "Expo is a managed setup that hides native project files, while the React Native CLI exposes the Android and iOS projects so you edit them directly. This outline specifies environment setup, core components, React Navigation, and store publishing, but it does not name Expo or the CLI. The team can confirm which toolchain is in use when you enquire."
      }
    ]
  },
  "java-for-test-automation": {
    "reference": "java-for-software-testing",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "How does Java for test automation differ from a Java full-stack course?",
        "a": "This track stays on the Java that automation engineers actually write: classes and interfaces, collections for test data, exception handling, and Maven plus TestNG wiring. A full-stack path would also cover web frameworks, databases, and application deployment, which are outside this syllabus. You practice organizing reusable test utilities rather than building product features."
      },
      {
        "ref": 1,
        "q": "Can manual testers with little or no coding experience learn this Java?",
        "a": "Manual testers can start here, though complete beginners should expect a steady pace. Early lessons cover variables, control flow, methods, and debugging, then move into objects, lists, maps, and reading CSV or JSON test data. Prior programming helps but is not assumed; the team can suggest whether a short basics refresh should come first."
      },
      {
        "ref": 2,
        "q": "What should I study after Java for test automation?",
        "a": "The natural next step is applying this Java inside browser automation: WebDriver scripts, TestNG annotations, and page objects. This course already introduces Maven layouts, TestNG suites, and how Selenium dependencies fit a test project, so those habits carry into larger suites with clearer failure logs and less duplicated setup."
      }
    ]
  },
  "selenium": {
    "reference": "selenium",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Can manual testers or non-IT freshers join Selenium training?",
        "a": "Manual testers are a common starting point, because the work is about driving a browser the way a test case already describes. You will learn locators, waits, the Actions API, and page object structure. Non-IT beginners should be comfortable with basic computer use and some programming logic; the team can advise if a Java primer should come first."
      },
      {
        "ref": 1,
        "q": "Does Selenium training include Maven, Git, and cross-browser execution?",
        "a": "Cross-browser setup, Grid concepts, and headless runs aimed at CI are part of the later modules, along with TestNG or JUnit integration and careful locator changes under version control. Alerts, frames, and multiple windows are handled earlier. Maven and Git are not named in the course outline, so confirm project tooling when you enquire."
      },
      {
        "ref": 2,
        "q": "Should I start with Selenium or with Playwright?",
        "a": "Start with Selenium if the teams you have in mind still automate with Java and WebDriver: you will spend time on locators, explicit waits, Actions, and page objects. Start with Playwright if you want built-in auto-waiting, traces, and JavaScript or TypeScript suites. Locator strategy and assertion habits transfer either way."
      }
    ]
  },
  "playwright": {
    "reference": "playwright",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Why are QA teams adopting Playwright in {place}?",
        "a": "Playwright reduces a common source of flaky end-to-end tests by auto-waiting for elements instead of fixed sleeps. The course covers selectors, fixtures, trace viewer debugging, parallel workers, and running the same suite in CI. You also combine UI flows with API checks and network interception, which is why automation teams add it beside older WebDriver suites."
      },
      {
        "ref": 1,
        "q": "Which programming language does the Playwright course use?",
        "a": "Playwright's main test runner is JavaScript, and TypeScript is the usual choice when teams want types on page objects and fixtures. The course outline does not name one language in the module list; it focuses on the Core API, selectors, tracing, parallelism, and CI. Confirm which language the current classes use when you enquire."
      },
      {
        "ref": 2,
        "q": "Can Playwright take the place of Postman for API tests?",
        "a": "Playwright does not replace Postman. It can call HTTP endpoints, check responses, and mock network traffic inside the same run as a UI scenario, which helps when you seed data and then assert what the page shows. Postman remains the usual place to explore collections. Here, API checks sit inside an end-to-end suite."
      }
    ]
  },
  "typescript": {
    "reference": "typescript",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Why is TypeScript worth learning for test automation?",
        "a": "Test suites grow brittle when response shapes and helper arguments are only implied. TypeScript checks those shapes at compile time through interfaces for API payloads, unions for test states, and generics for data builders. Async specs stay readable with async and await, and a CI type-check can catch a broken fixture before a browser launches."
      },
      {
        "ref": 1,
        "q": "Is JavaScript knowledge required before TypeScript?",
        "a": "Comfort with JavaScript variables, functions, and objects will make the type system easier. TypeScript adds a compiler on top of that syntax, so opening lessons contrast the two and cover unions, arrow functions, and strict mode. If your JavaScript is rusty, mention that when you enquire and the team can suggest a starting point."
      },
      {
        "ref": 2,
        "q": "Who should take the TypeScript course for test automation?",
        "a": "It suits manual testers moving into Playwright-style automation and JavaScript developers who want typed, maintainable specs. You practice interfaces for API responses, async flows in tests, modules, and generics for shared fixtures. It is a weak fit if you only want a general programming introduction with no automation goal."
      }
    ]
  },
  "medical-billing": {
    "reference": "medical-billing",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What separates medical billing from medical coding?",
        "a": "Coding turns a clinical note into ICD-10, CPT, and HCPCS values. Billing takes those values through the revenue cycle: verify coverage, obtain prior authorization when required, submit CMS-1500 or UB-04 claims, post payments from the remittance, and work denials and appeals. This course teaches enough code structure to bill accurately, with the emphasis on claims follow-up."
      },
      {
        "ref": 1,
        "q": "Who is suited to medical billing and revenue-cycle training?",
        "a": "A life-science degree is not required. You do need clear written English, comfort with forms and spreadsheets, and patience for payer rules. People from commerce, administration, or healthcare support often start here. The work involves ICD-10, CPT, and claim-form fields; the team can advise whether your background is a sensible start."
      },
      {
        "ref": 2,
        "q": "Are claim forms and denial scenarios covered in medical billing?",
        "a": "Claim forms are covered in the insurance module: CMS-1500 and UB-04 fields, electronic and paper submission, and how to read an explanation of benefits or remittance advice. You compare a rejection with a denial, then follow appeal and payment-posting steps. These are training scenarios around standard claim documents, not live patient accounts."
      }
    ]
  },
  "medical-coding": {
    "reference": "medical-coding",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is a medical degree required to study medical coding?",
        "a": "A medical degree is not required. Lessons introduce terminology plus ICD-10-CM for diagnoses, CPT for procedures, and HCPCS Level II for supplies and services. Nursing, pharmacy, or life-sciences study makes the clinical language easier, but that background is not a stated entry rule. The team can help you judge a realistic start."
      },
      {
        "ref": 1,
        "q": "Which classification systems are taught in medical coding?",
        "a": "You work with ICD-10-CM diagnosis codes, using the Alphabetic Index and Tabular List, CPT procedure codes across evaluation and management, surgery, radiology, pathology, and medicine, and HCPCS Level II for equipment and non-physician services. Modifiers and compliance rules around upcoding, downcoding, and unbundling are part of the same thread."
      },
      {
        "ref": 2,
        "q": "What careers do people pursue after medical coding training in {place}?",
        "a": "Learners usually aim at junior medical coder, trainee coder, or clinical coding analyst work in provider billing teams and revenue-cycle operations, assigning ICD-10-CM, CPT, and HCPCS codes from documentation. Jobzenter offers placement assistance, which does not guarantee a job, plus Career Lab resume and interview preparation."
      }
    ]
  },
  "ccnp-network": {
    "reference": "ccna",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What networking topics does this course cover?",
        "a": "The syllabus is advanced enterprise networking rather than a basics-only introduction. You configure OSPF areas and LSAs, EIGRP summarization, and BGP policies, then VLANs, RSTP, EtherChannel, and switch security. Later modules cover IPsec and remote-access VPNs, QoS queuing, and troubleshooting with show commands, plus an introduction to SD-WAN and Python automation."
      },
      {
        "ref": 1,
        "q": "Do classes use Cisco Packet Tracer or other lab simulations?",
        "a": "Packet Tracer is not listed in the course outline. Practice is described as configuring and troubleshooting OSPF, EIGRP, BGP, spanning tree, EtherChannel, access lists, NAT, and VPN tunnels, using show, ping, and traceroute style checks. DNA Center, SD-WAN, and a short Python automation introduction are also included. Confirm the lab platform when you enquire."
      },
      {
        "ref": 2,
        "q": "What job roles do learners typically aim for after this networking course?",
        "a": "People who finish advanced routing and switching often target network engineer, NOC, or infrastructure support roles where OSPF, BGP, VPNs, and QoS show up in daily troubleshooting. That is a direction, not an offer of employment. Jobzenter provides placement assistance and Career Lab interview preparation, and does not guarantee a role."
      }
    ]
  },
  "ethical-hacking": {
    "reference": "ethical-hacking",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What penetration testing phases does the ethical hacking course cover?",
        "a": "The flow follows an authorized test: footprinting and reconnaissance, scanning and enumeration, exploitation concepts, and written reporting. Web topics include SQL injection and cross-site scripting at a conceptual level, plus wireless security and privilege escalation, with tools named on the syllabus such as Nmap, Burp Suite, and Metasploit. Scope and permission frame every exercise."
      },
      {
        "ref": 1,
        "q": "Are the practical labs run in a safe, isolated environment?",
        "a": "The course outline stresses legal scope, authorization, and responsible scanning, but it does not name the lab platform. Topics include passive and active reconnaissance, vulnerability scanning, and post-exploitation ideas such as privilege escalation, all in a training context. Whether practice runs on isolated virtual machines is something to confirm when you enquire."
      },
      {
        "ref": 2,
        "q": "How does ethical hacking differ from a general cybersecurity course?",
        "a": "Ethical hacking is the offensive side done with permission: find weaknesses through reconnaissance, scanning, and controlled exploitation, then report them. The cybersecurity course is defensive, covering the CIA triad, firewalls, network segmentation, monitoring, incident response, and recovery planning. The two complement each other; The course outline does not teach security operations in depth."
      }
    ]
  },
  "cyber-security": {
    "reference": "cybersecurity",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What security skills does the cybersecurity course in {place} cover?",
        "a": "You start from the CIA triad and common threats, then practice network defense with firewalls, VPNs, segmentation, and packet analysis. Application topics include the OWASP Top 10 and secure coding review. Endpoint protection, SIEM-based detection, incident response, and recovery objectives such as RTO and RPO round out a defensive, operations-focused syllabus."
      },
      {
        "ref": 1,
        "q": "Is programming experience required before starting cybersecurity?",
        "a": "You can begin without a programming background. Early modules build the CIA triad, threat types, and how firewalls, VPNs, and segmentation work. Later, secure coding and code review assume you can read simple flaws such as SQL injection and cross-site scripting. Deep software engineering is not the focus; the team can suggest a starting point if networking is new."
      },
      {
        "ref": 2,
        "q": "What entry-level cybersecurity roles can learners aim for?",
        "a": "Typical targets are SOC analyst, junior security analyst, and network security support, where people monitor alerts, triage incidents, and check firewall or endpoint issues. The course outline highlights SOC operations, SIEM tools, and incident response, which match that kind of work. Placement assistance is available and does not guarantee a role."
      }
    ]
  },
  "azure-cloud": {
    "reference": "microsoft-azure",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Azure services does this course teach?",
        "a": "You cover regions and core services, then virtual machines, App Service, Functions, and AKS for compute. Storage includes Blob, disks, files, Azure SQL, and Cosmos DB. Networking covers virtual networks, security groups, load balancing, and identity through role-based access and Azure Active Directory. Monitoring, ARM templates, and cost management close the syllabus."
      },
      {
        "ref": 1,
        "q": "Does this course align with the Azure Administrator AZ-104 exam?",
        "a": "Several administration topics overlap the AZ-104 exam: identity and role-based access, virtual networks, virtual machines, storage, and monitoring. This syllabus also includes App Service, Functions, AKS, and Cosmos DB, which sit outside a narrow admin outline. Use the overlap as a study aid only, and confirm the current exam scope when you enquire."
      },
      {
        "ref": 2,
        "q": "Should I choose Azure administration or Azure data engineering?",
        "a": "Choose this course for platform administration: virtual machines, storage, virtual networks, identity, governance, and monitoring. It does not teach data-engineering pipelines, warehouses, or Spark-style analytics. If your goal is building data platforms rather than running infrastructure, say so when you enquire so the team can help you pick a better start."
      }
    ]
  },
  "google-cloud-gcp": {
    "reference": "google-cloud",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Google Cloud services does the training include?",
        "a": "The outline covers Compute Engine virtual machines, Google Kubernetes Engine, Cloud Storage, BigQuery, Cloud IAM, and VPC networks with load balancing. You also meet Cloud SQL, Cloud Run, Cloud Functions, and App Engine, then monitoring, logging, and cost control. Exercises are about configuring those services, not only naming them."
      },
      {
        "ref": 1,
        "q": "Who is a good fit for Google Cloud Platform training?",
        "a": "It suits people who already administer systems or build applications and want that work on Google infrastructure. The path runs through identity, networking, compute choices, and analytics such as BigQuery. If cloud ideas are new, ask the team which foundation to study before you begin."
      },
      {
        "ref": 2,
        "q": "Will I practise in the console and on the command line?",
        "a": "Labs follow the services on the syllabus: machines, clusters, buckets, IAM policies, and private networks with load balancers. Whether a given exercise uses the browser console, the gcloud command-line tool, or both is something the team can confirm when you enquire. You configure the resources yourself."
      }
    ]
  },
  "power-bi": {
    "reference": "power-bi",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Power BI skills does the training build?",
        "a": "You import files and database tables, reshape them in Power Query, and model facts and dimensions as a star schema. DAX measures, including CALCULATE, FILTER, and time intelligence such as year to date, become the KPIs. Reports then add slicers, drill-through, and publishing with refresh and row-level security."
      },
      {
        "ref": 1,
        "q": "Is programming experience required for Power BI?",
        "a": "You do not write a general-purpose application to produce a report. Comfort with Excel tables, and a little SQL when the source is a database, makes the early steps smoother. DAX is taught through formula patterns such as SUM and CALCULATE. Ask the team if spreadsheets are unfamiliar."
      },
      {
        "ref": 2,
        "q": "Will I create executive-style dashboards during the course?",
        "a": "A capstone takes raw data through a model into a multi-page report for decision makers, using slicers, bookmarks, and drill-through. Publishing introduces a workspace, scheduled refresh, and row-level security. You also practise explaining that report the way you would in an interview."
      }
    ]
  },
  "salesforce-crm": {
    "reference": "salesforce-administrator",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is Salesforce CRM a practical no-code route into IT work?",
        "a": "Most of the work is configuration. You set up leads, accounts, contacts, and opportunities, shape pipeline stages, and add validation rules plus simple Flows for repeated sales tasks. Reports and dashboards summarise that pipeline, and profiles limit who can see records. Application coding is not the focus."
      },
      {
        "ref": 1,
        "q": "Who is Salesforce CRM training in {place} designed for?",
        "a": "It fits people moving in from sales operations, support, or a non-computing background, and graduates who want a CRM skill without a heavy programming load. You should be ready to learn a product screen and business rules. The team can say whether your background is a comfortable match."
      },
      {
        "ref": 2,
        "q": "Are Salesforce Flows and Lightning App Builder part of the course?",
        "a": "Flow basics for everyday sales tasks are on the syllabus, along with validation rules, reports, and dashboards. Lightning App Builder, approval processes, and detailed sharing models are not listed as separate topics. Ask the team if your goal depends on those admin features."
      }
    ]
  },
  "power-automate": {
    "reference": "microsoft-power-automate",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is coding experience required for Microsoft Power Automate?",
        "a": "Cloud flows are assembled from triggers, actions, and connectors rather than written as a standalone program. Conditions, loops, and short expressions still appear, so clear step-by-step thinking matters. Desktop flows are outlined mainly as a contrast. The team can judge a starting point if automation is new to you."
      },
      {
        "ref": 1,
        "q": "Which business workflows will I automate?",
        "a": "Practice centres on approval and notification patterns, and on flows that read or update Excel and SharePoint data. Conditions and loops choose the path, and run history shows where a step failed. A capstone joins those pieces into one automation you can share. The sample process is confirmed when you enquire."
      },
      {
        "ref": 2,
        "q": "How long does Power Automate training take?",
        "a": "A length is not fixed in this answer, so Jobzenter's team confirms how the current outline is paced when you enquire. The time is spent on automated, instant, and scheduled flows, then on error handling and sharing a working flow with others. Ask about availability in that same conversation."
      }
    ]
  },
  "angular-development": {
    "reference": "angular",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What topics does the Angular course in {place} include?",
        "a": "You work in TypeScript and build the interface from components, services, routing, and forms. RxJS is used for asynchronous streams, such as data coming back from an API. Testing is on the skill list, and the project work moves toward deploying what you built. The team can walk through the current outline."
      },
      {
        "ref": 1,
        "q": "Is JavaScript required before starting Angular?",
        "a": "HTML, CSS, and everyday JavaScript are the realistic baseline, because components sit on that base and TypeScript adds types on top of JavaScript. A previous front-end job is not required. If functions or the page structure are unfamiliar, ask whether a short revision should come first."
      },
      {
        "ref": 2,
        "q": "Where do teams in {place} commonly use Angular?",
        "a": "Angular is typically chosen for large single-page applications: admin consoles, customer portals, and internal tools that many developers share. Components, routing, and services keep that kind of interface organised. Hiring demand changes over time, and Jobzenter offers placement assistance without promising a role."
      }
    ]
  },
  "microsoft-sharepoint": {
    "reference": "microsoft-sharepoint",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does Jobzenter's Microsoft SharePoint training cover?",
        "a": "You create modern sites, document libraries, and lists, then apply metadata and permissions so the right people can open or edit content. Power Platform and workflows, including Power Automate, sit on those lists. Custom SPFx web parts are the development piece for extending a page."
      },
      {
        "ref": 1,
        "q": "Is this SharePoint course for administrators, developers, or both?",
        "a": "Both directions are in the outline. Site and admin basics cover libraries, lists, permissions, and keeping an intranet orderly. Developers extend the same sites with SPFx web parts and Power Platform automation. Tell the team which role you want so they can judge the fit."
      },
      {
        "ref": 2,
        "q": "How does SharePoint connect with Power Automate in this course?",
        "a": "A cloud flow can start when a list item or a library file changes, then request an approval, notify someone, or write an update back to SharePoint. The site stays the content store and the flow carries the process. That pairing is part of the workflow topics."
      }
    ]
  },
  "react-js-development": {
    "reference": "reactjs",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which core React concepts does this course teach?",
        "a": "You compose screens from components, pass data with props, and hold changing values in state. Hooks, Context, and Redux are how that state is managed as the app grows, and the router moves between views. API integration loads remote data, and a deployment exercise ships the finished app."
      },
      {
        "ref": 1,
        "q": "What should I know before starting React.js?",
        "a": "HTML, CSS, and comfortable JavaScript are the usual baseline, especially functions, arrays, and asynchronous calls. React itself is introduced from the component model onward, but it assumes those web skills rather than replacing a beginner web course. The team can suggest a starting point if you are earlier than that."
      },
      {
        "ref": 2,
        "q": "What is a sensible next step after React.js?",
        "a": "Once components, hooks, routing, and API calls are steady, many people add a framework that renders React on a server, or a back end they control beside the UI. Redux and Context are already inside this course for client state. The team can recommend a follow-on that matches your goal."
      }
    ]
  },
  "devops": {
    "reference": "devops",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which CI/CD and container tools does DevOps training include?",
        "a": "The tooling focus is Git for source control, Jenkins to run pipelines, and Docker to package an application as an image. Monitoring and an introduction to infrastructure as code show how a delivered system is described and watched. Container orchestration is a separate subject from this outline."
      },
      {
        "ref": 1,
        "q": "Is prior development experience required for DevOps?",
        "a": "A previous software job is not a formal requirement. You will use Git, a terminal, and pipeline configuration, so basic scripting comfort matters, and command-line habits are worth revising if they are new. The team can advise whether this course or a shorter foundation should come first."
      },
      {
        "ref": 2,
        "q": "What pipeline work do learners practise in DevOps training?",
        "a": "A typical exercise connects a Git repository to a Jenkins job so a change can start a build, then uses Docker to package the result. Monitoring and a short infrastructure-as-code introduction show what happens after that hand-off. The sample application is confirmed with the team."
      }
    ]
  },
  "kubernetes": {
    "reference": "kubernetes",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Kubernetes topics does this course teach?",
        "a": "You schedule work as pods, keep the desired count with Deployments, and expose applications through Services and Ingress. Scaling is how that count changes with load, and Helm is introduced to package manifests. Those objects are the core; further cluster topics can be checked when you enquire."
      },
      {
        "ref": 1,
        "q": "Do I need Docker knowledge before Kubernetes?",
        "a": "It helps to know what a container image is and how a container differs from a virtual machine, because the cluster schedules containers rather than installing software on a server by hand. Expert Docker skills are unnecessary. If images are new, ask whether a short primer should come first."
      },
      {
        "ref": 2,
        "q": "Does the course include Helm and rolling updates?",
        "a": "Helm is introduced so a chart can template and install related manifests together instead of applying files one by one. A Deployment rolling update replaces old pods with a new template while the Service keeps traffic available. Health probes and access-control policies are not listed separately."
      }
    ]
  },
  "jenkins": {
    "reference": "jenkins",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does the Jenkins CI/CD course teach?",
        "a": "You define jobs and pipelines, add the plugins those jobs need, and connect GitHub so a repository change can start a build. A successful run stores artifacts that a later step can deploy. The closing emphasis is on habits that keep a pipeline readable and easier to maintain."
      },
      {
        "ref": 1,
        "q": "Who benefits from a course focused on Jenkins?",
        "a": "It suits developers, testers, and people who own releases and want Jenkins specifically for a build, test, and deploy path. Comfort with Git, and with what a build script produces, is the useful background. If that is thin, ask whether a broader DevOps introduction should come first."
      },
      {
        "ref": 2,
        "q": "How long does Jenkins training take?",
        "a": "Length and seat availability are confirmed by Jobzenter's team when you enquire, rather than fixed in this answer. The sessions focus on pipelines, jobs, plugins, GitHub integration, artifacts, and a capstone you can explain in an interview. Ask about the current outline at the same time."
      }
    ]
  },
  "terraform": {
    "reference": "terraform",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which infrastructure-as-code ideas does the Terraform course cover?",
        "a": "Learners write infrastructure in HCL, attach cloud providers, and group resources into reusable modules. Practice covers state, workspaces, and reviewing a plan before anything is applied, using AWS and Azure labs. The point is repeatable cloud setup instead of clicking through a console by hand."
      },
      {
        "ref": 1,
        "q": "Why does Terraform matter in cloud and DevOps interviews?",
        "a": "Interviewers often ask how a team versions infrastructure the same way it versions application code. You should be able to explain providers, modules, and state, and why a plan is reviewed before apply. That shows you can change cloud resources safely and repeatably. Career Lab mock interviews are a place to rehearse those answers."
      },
      {
        "ref": 2,
        "q": "Which cloud platforms are used in the Terraform labs?",
        "a": "Labs run on AWS and Azure, so you declare resources with providers, then plan and apply against those clouds. You also practice keeping state consistent when one configuration targets more than one environment. The team can confirm the lab account setup for a given group when you enquire."
      }
    ]
  },
  "core-java": {
    "reference": "core-java",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What concepts does the Core Java course cover?",
        "a": "You work through Java syntax and object-oriented design, including encapsulation, inheritance, polymorphism, and abstraction. Practice then moves to exceptions, file input and output, collections such as lists and maps, and an introduction to multithreading. A portfolio project ties those pieces into code you can talk through."
      },
      {
        "ref": 1,
        "q": "Is Core Java suitable for complete beginners?",
        "a": "The course opens with the language itself: setting up a JDK, writing a first program, and using types, loops, and methods. Complete beginners can start, though comfort with everyday computer use helps. If you already know another language, the team can suggest how quickly to move into OOP and collections."
      },
      {
        "ref": 2,
        "q": "Which career paths can Core Java prepare you for?",
        "a": "Core Java is the base for backend and enterprise work that uses the JVM. Once OOP, collections, and exceptions are comfortable, people often continue into web APIs, advanced server-side Java, or test automation written in Java. Jobzenter offers placement assistance and does not guarantee a role. The team can suggest a sensible next course when you enquire."
      }
    ]
  },
  "advanced-java": {
    "reference": "advanced-java",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "How is Advanced Java different from Core Java?",
        "a": "Core Java is the language and object model: classes, collections, and exceptions. This course moves onto the server. JDBC talks to a database with SQL, servlets handle HTTP requests, and JSP builds the page sent back. You also use Maven to build the project and common design patterns to structure that backend code."
      },
      {
        "ref": 1,
        "q": "What should I already know before Advanced Java?",
        "a": "You should already be comfortable writing Java classes, using OOP, loops, and collections, and reading a simple SQL query. Servlets and JDBC assume that base. If those topics are rusty, a core Java refresher is the better first step. The team can advise whether you are ready or should begin one step earlier."
      },
      {
        "ref": 2,
        "q": "How does Advanced Java help when interviews turn to Spring Boot or backend work?",
        "a": "Spring Boot hides much of what servlets and JDBC do in the open. Interviewers still ask how a request reaches a method, how a connection is obtained, and how SQL runs. Practising that lifecycle, plus Maven builds and a few design patterns, makes later framework questions easier to reason about. Career Lab mock interviews let you rehearse them."
      }
    ]
  },
  "core-python": {
    "reference": "core-python",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What will I learn in the Core Python course in {place}?",
        "a": "You start with syntax, then lists, tuples, dictionaries, and sets, and you write functions that pass data between them. Modules, object-oriented classes, and small scripts come next, with a project that uses those pieces together. The aim is to read and write straightforward Python without getting stuck on the basics."
      },
      {
        "ref": 1,
        "q": "Is Core Python a good start for non-IT beginners heading toward AI or data analytics?",
        "a": "Python syntax stays close to plain English, so people from non-IT backgrounds often use it as a first language. This course stays on syntax, data structures, functions, and OOP, which later analytics or machine-learning work assumes. It does not teach models or dashboards itself. The team can advise whether this is the right starting point for your goal."
      },
      {
        "ref": 2,
        "q": "Will Core Python include practical coding exercises?",
        "a": "Sessions are mentor-led and built around exercises, not lectures alone. You write syntax, reshape data structures, define functions, and model small problems with classes. A capstone project asks you to combine those skills in a script you can explain. Which editor is used can be confirmed when you enquire."
      }
    ]
  },
  "advanced-python": {
    "reference": "advanced-python",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What topics does Advanced Python add beyond the basics?",
        "a": "Once functions and classes are familiar, the course moves to decorators that wrap behaviour, generators that yield values lazily, and concurrency for work that overlaps. You also package code for reuse, write tests, and look at how a larger Python application is structured. These are patterns you meet in real codebases, not extra syntax drills."
      },
      {
        "ref": 1,
        "q": "Who is Advanced Python meant for?",
        "a": "Join if you can already write loops, functions, and classes in Python and want tighter code. Decorators, generators, and concurrency are hard to follow without that base. People heading toward backend services, automation, or data scripts often take this as the step after core Python. The team can confirm a starting point if you are unsure."
      },
      {
        "ref": 2,
        "q": "How much time should I plan for the Advanced Python program?",
        "a": "The published length sits with the course details, and the team confirms the current timetable when you enquire. Time on the program goes into decorators, generators, concurrency, packaging, testing, and application structure, with hands-on exercises and a capstone rather than a lecture count you would have to guess."
      }
    ]
  },
  "c-and-cpp-programming": {
    "reference": "c-and-cpp-programming",
    "directMatch": true,
    "layout": [
      "core-modules",
      "duration-batch",
      "topic",
      "topic",
      "topic"
    ],
    "items": [
      {
        "ref": 2,
        "q": "Are projects, mentoring, and placement support part of C and C++ programming?",
        "a": "Training is mentor-led, with hands-on work on C basics, pointers, C++ objects, and an introduction to the standard template library. A capstone project gives you something to discuss. Career Lab covers resumes, interview preparation, and mock interviews, and Jobzenter offers placement assistance. That support does not guarantee a job."
      },
      {
        "ref": 3,
        "q": "Where in {place} can I study Java or Python?",
        "a": "This is the C and C++ course: mentor-led practice on pointers, objects, and problem solving. Java and Python are different languages, taught as their own programs. If that is the goal instead, ask the team which starting language fits you. They can point you to the matching program when you enquire."
      },
      {
        "ref": 4,
        "q": "What is a sensible first programming language for a beginner?",
        "a": "Python is usually the gentlest first language because the syntax stays out of the way. Java suits people aiming at large business systems. C and C++ are the better start when you want memory, pointers, and how a program actually uses the machine. There is no single right choice. The team can help you pick from your goal."
      }
    ]
  },
  "dsa": {
    "reference": "data-structures-and-algorithms",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which data structures and algorithms does this DSA course cover?",
        "a": "You study arrays and linked lists, then trees and graphs, along with sorting and searching. Complexity analysis is part of the work, so you compare time and space instead of stopping at a solution that merely runs. Interview preparation uses those structures on problems you can dry-run and explain."
      },
      {
        "ref": 1,
        "q": "Do DSA exercises have to be written in one particular language?",
        "a": "The ideas are not tied to one language. An array, a tree traversal, or a sort has the same logic in C++, Java, or Python, and only the syntax changes. The course outline does not fix a single language for the exercises. Tell the team which language you already write, and they can confirm how practice will run."
      },
      {
        "ref": 2,
        "q": "Why do product-company coding interviews care about DSA?",
        "a": "Many coding interviews ask you to pick a structure, then defend its cost. Practising arrays, lists, trees, graphs, and sorts while stating time and space complexity builds that habit. Career Lab adds mock interviews so you explain a solution out loud. Strong practice helps, and Jobzenter does not guarantee an interview outcome."
      }
    ]
  },
  "html-and-css": {
    "reference": "html-and-css",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What kind of pages will I create in the HTML and CSS course?",
        "a": "You build responsive pages with semantic HTML5 and CSS3. Layout work uses Flexbox and Grid so sections reflow on smaller screens instead of breaking. Accessibility is practiced alongside the visual layout, and a capstone brings the page structure into one project you can show."
      },
      {
        "ref": 1,
        "q": "Can I start HTML and CSS without a technical background?",
        "a": "You do not need earlier programming experience. HTML is markup for page structure, and CSS is the language that sets layout, color, and spacing, including Flexbox and Grid. If you can use a browser and a text editor, you can begin. The team can still suggest a starting point if using a computer is new to you."
      },
      {
        "ref": 2,
        "q": "Which skill usually comes after HTML and CSS?",
        "a": "HTML and CSS describe structure and layout, but they do not make a page respond to clicks. The usual next skill is JavaScript, then a UI library once you can update the page from code. Flexbox and Grid stay useful either way. The team can suggest which follow-on course matches the kind of interface you want to build."
      }
    ]
  },
  "figma": {
    "reference": "figma",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What UI/UX skills does the Figma course in {place} cover?",
        "a": "You design in frames, build components you can reuse, and use auto-layout so spacing holds when content changes. Prototyping links screens so a flow can be clicked through. Design systems and handoff notes show how a developer would pick up the file. A capstone pulls those skills into one interface."
      },
      {
        "ref": 1,
        "q": "Is coding or sketching required before I start Figma?",
        "a": "Coding is not required. Figma is a layout tool: you place frames, assemble components, and prototype clicks. Freehand drawing skill is also unnecessary; what matters is arranging an interface so someone can use it. If you have never opened a design file, the team can advise how to start."
      },
      {
        "ref": 2,
        "q": "Will I leave with UI work I can show?",
        "a": "You practice frames, components, auto-layout, and a clickable prototype, then assemble them in a capstone project. That file is something you can walk through in an interview: the structure, the reusable parts, and the handoff. How you publish it, and on which site, is your choice. The team can suggest what to include."
      }
    ]
  },
  "photoshop": {
    "reference": "photoshop",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which skills does the Adobe Photoshop course teach?",
        "a": "You work in layers, use masks to hide or reveal parts of an image, and retouch photos so edits stay controlled. Typography and compositing turn those pieces into a designed asset, and export settings prepare the file for the size and format you need. Creative projects and a capstone give you finished pieces to discuss."
      },
      {
        "ref": 1,
        "q": "Who gets the most from Photoshop training in {place}?",
        "a": "The course suits people who want practical image editing: layers, masks, retouching, type, and clean exports. Graphic-design beginners and anyone producing creative assets for screens often get the most from that practice. A design degree is not required. The team can tell you whether your current skill matches the course."
      },
      {
        "ref": 2,
        "q": "Does Photoshop training use real commercial client briefs?",
        "a": "Practice is hands-on: you retouch, composite, and set type on creative projects rather than only watching tool menus. A capstone asks you to finish an asset and export it. These are training exercises, not client contracts. If you want work that resembles a particular industry brief, ask the team what the current projects cover."
      }
    ]
  },
  "graphic-design": {
    "reference": "graphic-design",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which design areas will I practise in the Graphic Design course?",
        "a": "You will work on visual hierarchy, colour, typography, branding, and layouts. Practice means arranging type and colour so a message is easy to scan, then producing branding assets and page layouts that can sit in a portfolio. The focus is static visual communication for brands, not interactive product screens."
      },
      {
        "ref": 1,
        "q": "What separates Graphic Design from UI/UX Design?",
        "a": "Graphic design judges a still composition: hierarchy, colour, type, branding, and layout carrying a message. UI/UX design judges an interactive product: screens, flows, and how a control responds when someone uses it. Both need visual taste, but one output is a brand or campaign asset and the other is a usable interface."
      },
      {
        "ref": 2,
        "q": "Can someone without a technical degree pursue freelance or agency graphic design work?",
        "a": "A technology degree is not the deciding factor. Clients and studios look for a portfolio that shows hierarchy, colour, typography, branding, and layouts. Non-technical graduates can aim at junior studio roles or freelance brand work once that portfolio is credible. Jobzenter provides placement assistance and Career Lab interview practice, and it does not guarantee a job."
      }
    ]
  },
  "canva": {
    "reference": "canva",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Why take Canva with a mentor instead of learning only from templates?",
        "a": "Templates are a starting point, not a system. With a mentor you build a brand kit so colour and type stay consistent, then adapt it across social posts, presentations, and print assets. Collaboration practice shows how several people can reuse that kit without the layout drifting from one file to the next."
      },
      {
        "ref": 1,
        "q": "Who is the Canva course in {place} meant for?",
        "a": "It is aimed at marketers, content creators, small-business owners, educators, and social media managers who need social posts, presentations, and print assets quickly. Everyday computer use is a realistic start, since the work happens inside Canva rather than in code. The team can advise if a broader design course would suit you better."
      },
      {
        "ref": 2,
        "q": "How long should I plan for the Canva course?",
        "a": "The running length and the batch you can join are confirmed when you enquire, because availability changes. The learning itself covers templates, a brand kit, social posts, presentations, print assets, and collaboration, and it finishes with a portfolio piece. Contact the team for the current schedule before you block dates."
      }
    ]
  },
  "data-analytics": {
    "reference": "data-analytics",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "topic",
      "topic"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is Data Analytics offered in {place} with placement assistance?",
        "a": "Jobzenter runs mentor-led analytics practice covering Excel, SQL, Python basics, visualisation, dashboards, and storytelling with data. Placement assistance is offered through Career Lab, where you build a resume and rehearse interviews. That help is preparation for applications. It does not guarantee a job."
      },
      {
        "ref": 1,
        "q": "Do I need a coding or maths background before Data Analytics?",
        "a": "You do not need a prior programming job. The course begins with Excel and the habit of explaining a table, then moves to SQL and Python basics. Comfort with percentages and simple charts matters more than advanced mathematics. If your background is non-IT, the team can advise on a starting point."
      },
      {
        "ref": 2,
        "q": "Which tools will I use during Data Analytics?",
        "a": "Expect Excel for tables and summaries, SQL for querying stored rows, and Python basics for light analysis steps. You also create visualisations and dashboards, then practise storytelling so a figure answers a business question. Software beyond that list is not assumed; the team can confirm the current tool set when you enquire."
      },
      {
        "ref": 3,
        "q": "Which roles do learners apply for after Data Analytics training in {place}?",
        "a": "Typical applications are data analyst, reporting, and dashboard roles where Excel, SQL, and a clear visual story are part of the daily work. A capstone project and Career Lab mock interviews help you talk through that work. Employers make the hiring decision, and Jobzenter does not guarantee a role."
      },
      {
        "ref": 4,
        "q": "Will I build dashboard projects during Data Analytics?",
        "a": "Dashboard work is part of the practice. You combine Excel, SQL, and Python basics into visualisations, then use storytelling to say what the numbers mean. A capstone portfolio project pulls those steps together. The syllabus does not promise separate real-time streaming systems; ask whether the current brief uses live data."
      }
    ]
  },
  "ai-and-ml": {
    "reference": "ai-and-machine-learning",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "topic",
      "topic"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Why join the AI and ML course in {place}?",
        "a": "The course is practical work on machine learning, not a survey of buzzwords. Using Python, you compare supervised and unsupervised algorithms, engineer features, and evaluate whether a model is actually useful. A short deployment introduction and a project show how that trained model might be put into use."
      },
      {
        "ref": 1,
        "q": "What should I know before starting AI and ML?",
        "a": "Plan on basic computer skills and high-school mathematics, especially averages, percentages, and reading a simple graph. Python is part of the course, yet some comfort with logic makes the first algorithms less steep. This is a poor fit as a first-ever technical subject without guidance. The team can advise on a starting point."
      },
      {
        "ref": 2,
        "q": "Is placement assistance included with AI and ML in {place}?",
        "a": "Placement assistance is included. Career Lab covers resume building, interview preparation, and mock interviews in which you explain a model, the features you chose, and the evaluation result. Bring a project you can defend. Jobzenter does not guarantee interviews or offers."
      },
      {
        "ref": 3,
        "q": "What machine learning topics and tools does the course cover?",
        "a": "Python is the implementation language. Topics are machine learning algorithms for supervised and unsupervised problems, feature engineering, and model evaluation so you can judge accuracy rather than trust a single score. An introduction to deployment sketches how a model might be served. Named libraries beyond Python are confirmed when you enquire."
      },
      {
        "ref": 4,
        "q": "How are batch options for the AI and ML course confirmed?",
        "a": "Weekday, weekend, online, and classroom formats are not stated as a standing menu. Class mode and whether a batch is open are confirmed when you enquire by phone or the enquiry form. The teaching itself stays mentor-led, with Python practice on algorithms, features, evaluation, and a short deployment introduction."
      }
    ]
  },
  "gen-ai": {
    "reference": "generative-ai",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is advanced coding required before Generative AI?",
        "a": "Advanced software engineering is not the entry requirement. You should be able to follow technical steps, because the work connects prompts to small AI application workflows. Core topics are large language models, prompting, and an introduction to retrieval-augmented generation, plus ethics and use cases. Ask the team if you have never written any code."
      },
      {
        "ref": 1,
        "q": "How does Generative AI differ from AI and machine learning?",
        "a": "A machine learning course trains models that classify or predict from structured data, then scores them with evaluation metrics. Generative AI centres on large language models that produce new text or other content from a prompt. Retrieval-augmented generation adds a document lookup so the answer can be grounded in supplied text. One predicts; the other generates."
      },
      {
        "ref": 2,
        "q": "Will I build RAG workflows and AI applications?",
        "a": "You will practise prompting, an introduction to retrieval-augmented generation, and AI application workflows built around a large language model. In that RAG pattern you retrieve relevant passages and then ask the model to answer from them. Ethics and use cases are discussed alongside the build. Named agent frameworks are confirmed when you enquire, not assumed."
      }
    ]
  },
  "python-for-data-analyst": {
    "reference": "python-for-data-analytics",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Python libraries does the data analyst course cover?",
        "a": "pandas and NumPy are the libraries you will use throughout. A pandas DataFrame holds rows and columns so you can filter, join, and aggregate. NumPy provides the numerical arrays that make those operations fast. Around them you clean messy values, run exploratory analysis, visualise patterns, and write up a report."
      },
      {
        "ref": 1,
        "q": "How does Python for Data Analyst differ from a core Python course?",
        "a": "Core Python is general programming: syntax, functions, and logic for many kinds of software. This course aims those skills at tables. Every exercise is about importing data, cleaning it, exploring it, and summarising it with pandas and NumPy, then visualising and reporting the finding. You finish with an analyst workflow, not a standalone app."
      },
      {
        "ref": 2,
        "q": "Who is Python for Data Analyst a good fit for?",
        "a": "Spreadsheet users and reporting analysts who want to automate cleaning and exploration in code are the clearest fit. Freshers can join if they are ready to learn Python syntax, though thinking in tables takes practice. Deep software engineering is unnecessary. The team can advise on a starting point for your background."
      }
    ]
  },
  "tableau": {
    "reference": "tableau",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What will I practise in Tableau training?",
        "a": "You connect Tableau to a data source, pick charts that match the question, and write calculated fields when a needed measure is not already in the table. Filters let a viewer slice the view, and dashboards assemble those views into one story. Publishing practice covers how a finished dashboard is shared. Extra features are confirmed when you enquire."
      },
      {
        "ref": 1,
        "q": "Should Tableau or Power BI come first?",
        "a": "Tableau is often chosen first when the priority is visual exploration: dragging fields into charts, calculations, filters, and dashboards. Power BI is often chosen first when reports must live beside other Microsoft data tools. Neither tool is universally the right start. Match the choice to the teams you want to join, and ask Jobzenter which course fits that path."
      },
      {
        "ref": 2,
        "q": "Will dashboards be published, including on Tableau Public?",
        "a": "Publishing is a practised skill: you package charts, filters, and dashboards so another person can open the story. Tableau Public is a widely used host for a public portfolio viz, but whether class work is posted there is confirmed when you enquire. A shared link still needs a clear narrative behind the charts."
      }
    ]
  },
  "sas": {
    "reference": "sas",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does the SAS course in {place} cover?",
        "a": "Coverage centres on the DATA step, which reads input and builds a SAS data set one row at a time, and on PROC SQL for querying and joining those sets. You also prepare data, produce reports, and follow an analytics workflow through to a project. Procedures beyond PROC SQL are confirmed with the team when you enquire."
      },
      {
        "ref": 1,
        "q": "Who is the SAS course in {place} suited to?",
        "a": "It suits people moving into analytics or reporting on structured business data, including statistics graduates and others who expect SAS in their industry. You do not need to be a professional developer, but table logic should not be new to you. The team can advise if a Python analytics course is a better start."
      },
      {
        "ref": 2,
        "q": "Is earlier coding experience required for Base SAS?",
        "a": "Earlier coding helps, and it is not treated as a hard prerequisite. SAS uses its own pattern: a DATA step to shape rows, then PROC steps such as PROC SQL to query and report. You learn that pattern on structured datasets. If you have never written a program, tell the team so they can advise on a starting point."
      }
    ]
  },
  "r-programming": {
    "reference": "r-programming",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What will I learn in the R Programming course?",
        "a": "You begin with R basics, including vectors and data frames, then tidyverse workflows that filter, group, and reshape tables. ggplot2 is used to build layered charts, and statistics sessions cover summaries you should be able to explain. Reproducible reporting and a project turn the analysis into a document someone else can follow."
      },
      {
        "ref": 1,
        "q": "When is R a better choice than Python?",
        "a": "Choose R when the task is statistical: tidyverse wrangling, formal summaries, and ggplot2 charts are its strength, which is why research and biostatistics teams still rely on it. Python is often smoother when that analysis must live inside a larger application or pipeline. Learn the one your target work uses first. The team can help you decide."
      },
      {
        "ref": 2,
        "q": "Does R Programming include statistical case-study work?",
        "a": "You apply statistics to datasets instead of stopping at formulas. A typical pass is to clean with the tidyverse, answer a question using summary statistics, and plot the result in ggplot2. Reproducible reporting and a project make that work explainable to someone else. The dataset varies; ask the team what the current brief uses."
      }
    ]
  },
  "data-analyst-microsoft-azure": {
    "reference": "data-analyst-with-microsoft-azure",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "How is Data Analyst with Microsoft Azure different from a standard analytics course?",
        "a": "A standard analytics course usually stays on local spreadsheets, queries, and charts. This one moves the analyst workflow onto Azure: data services, storage, an overview of how pipelines move data, analytics tools, dashboards, and security basics. You practise cloud workflows an analyst can explain, rather than desktop-only reporting."
      },
      {
        "ref": 1,
        "q": "Does Data Analyst with Microsoft Azure teach advanced SQL as well as Azure?",
        "a": "The listed topics are Azure data services, storage, analytics tools, dashboards, security basics, and a pipelines overview. Advanced SQL, such as window functions and complex subqueries, is not named as its own module. Querying may still appear inside an analytics tool. The team can confirm how much SQL the current run includes."
      },
      {
        "ref": 2,
        "q": "Which roles do Azure data analyst learners typically aim for?",
        "a": "Learners usually aim at cloud data analyst or dashboard roles where Azure storage, data services, and a basic sense of pipelines show up in the job description. A project plus Career Lab interview preparation helps you explain security basics as well. Hiring remains the employer decision, and Jobzenter does not guarantee a role."
      }
    ]
  },
  "data-engineering-microsoft-azure": {
    "reference": "data-engineering-with-microsoft-azure",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which tools does the Data Engineering with Microsoft Azure course cover?",
        "a": "The syllabus centres on Azure Data Factory for ingestion, cloud storage for landing files, an introduction to Spark for transformation, and warehouse patterns for tables other people query. Orchestration and monitoring are included so a pipeline can be scheduled and checked when a run fails. Ask the team which exact Azure service names the current labs use."
      },
      {
        "ref": 1,
        "q": "Should I pick data analytics or data engineering?",
        "a": "Pick analytics if you want to explore data, build reports, and explain results. Pick this track if you want to move data: ingest it, transform it, and land it in a warehouse others can query. Azure Data Factory, storage, Spark, and warehousing are the tools of that second path. The team can help you decide which starting point matches your background."
      },
      {
        "ref": 2,
        "q": "Does the Azure data engineering track include SQL and Python?",
        "a": "Published topics are Azure Data Factory, storage, a Spark introduction, warehousing, orchestration, and monitoring. Warehouse work often uses SQL, and Spark examples are commonly written in Python, but neither language is listed as its own module. Ask how much querying and scripting the labs expect, and whether a short prep would help before you begin."
      }
    ]
  },
  "data-engineering-gcp": {
    "reference": "data-engineering-with-gcp",
    "directMatch": true,
    "layout": [
      "topic",
      "why-choose",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which Google Cloud tools does Data Engineering with GCP cover?",
        "a": "You work with Google Cloud Storage for files, BigQuery for analytical tables, and an introduction to Dataflow for processing. Pipelines and scheduling are listed too, so you connect those pieces into a flow you can run again, then apply them in a project. Anything beyond that list should be confirmed with the team before you enrol."
      },
      {
        "ref": 1,
        "q": "Why learn data engineering on GCP?",
        "a": "BigQuery lets you query large tables in SQL without operating a warehouse server yourself. Google Cloud Storage is where raw files land, and Dataflow is the processing step between storage and analysis. Teams choose this stack when they want those three jobs on one cloud. You practise the pattern in labs and a project. Which employers use it depends on the market, and training alone does not decide that."
      },
      {
        "ref": 2,
        "q": "Are workflow orchestration and Python DAGs part of the practice?",
        "a": "Scheduling and pipelines are in the course outline, so you learn how steps run in order and how a flow is started again. Python DAG authoring and a named orchestrator are not listed. If you specifically need Airflow-style graphs, ask whether that exercise is in the plan or whether scheduling stays inside Google Cloud's own tools."
      }
    ]
  },
  "mongodb": {
    "reference": "mongodb-database",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What does MongoDB training cover?",
        "a": "You model data as documents and practise create, read, update, and delete operations on collections. Indexing, aggregation, and schema design sit alongside drivers, which are how an application connects to the database. Secure deployment is in scope, so you also look at tightening access before a database is shared. A portfolio project is where those pieces come together."
      },
      {
        "ref": 1,
        "q": "Should I learn MongoDB if I already know SQL?",
        "a": "SQL and documents fit different shapes of data. Tables suit fixed columns and strict joins. MongoDB stores JSON-like documents, so a product catalog or user profile can gain fields without a migration on every release. People who already write SQL still meet document stores in APIs and services. This course is the hands-on side of that shift: modeling, CRUD, indexes, and aggregation."
      },
      {
        "ref": 2,
        "q": "Why does aggregation pipeline practice matter in interviews?",
        "a": "Interview exercises often ask you to filter, group, and reshape documents without pulling them into a spreadsheet. Aggregation does that inside the database. Match narrows the set, group summarises it, lookup brings in another collection, and unwind flattens arrays. Rehearsing those stages on realistic data makes it easier to explain both the pipeline and the figures it returns."
      }
    ]
  },
  "mssql": {
    "reference": "mssql-database",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which T-SQL skills are covered in the MSSQL course?",
        "a": "You write T-SQL against tables, then focus on joins that combine related data and stored procedures that package logic you will run again. Indexing is taught as a way to speed lookups that happen often. Backup and security cover restore points and who is allowed to connect. Performance tuning is practised through those query and index exercises."
      },
      {
        "ref": 1,
        "q": "Who gets the most from Microsoft SQL Server training?",
        "a": "Analysts who pull reports, developers whose applications depend on T-SQL, and support engineers who handle backups and permissions tend to use this immediately. The daily work is querying, joins, procedures, and indexes, so comfort with tables and logical conditions helps. If databases are new to you, ask the team whether to start here or with a gentler SQL introduction."
      },
      {
        "ref": 2,
        "q": "Can someone from a non-IT background learn MSSQL?",
        "a": "You can start without an IT degree if you are comfortable following logical steps, but SQL Server is a working database engine, not a light overview. Early exercises are tables and T-SQL, then joins, procedures, indexing, backup, and security. Tell the team about your background. They can say whether this is a sensible start or whether a foundations conversation would help first."
      }
    ]
  },
  "mysql": {
    "reference": "mysql-database",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What will I learn in the MySQL course?",
        "a": "You design schemas, write SQL, and join tables so related records stay consistent. Indexes speed the lookups you repeat, and transactions keep a group of changes all-or-nothing if a step fails midway. The apps topic links those queries to how a backend reads and writes rows. Architecture and query tuning run through the labs and the portfolio project."
      },
      {
        "ref": 1,
        "q": "Is MySQL a good first database skill for freshers?",
        "a": "It is a practical first relational database because tables, keys, joins, and indexes show up across development, testing, and reporting work. The course begins with schema design and SQL rather than assuming you already run servers. If you have never written a query, say so. The team can tell you whether to begin here or review basic table ideas first."
      },
      {
        "ref": 2,
        "q": "Does MySQL sit well beside Python, Java, or BI work?",
        "a": "Those paths all need a store for rows. Python and Java applications usually call SQL for inserts and joins, and reporting starts from the same SELECT habits. Transactions and indexes matter once real users are writing data at the same time. This course does not teach those languages. The SQL you practise is the shared layer, and the team can suggest how to sequence a follow-on course."
      }
    ]
  },
  "postgresql": {
    "reference": "postgresql-database",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What makes PostgreSQL training useful for developers and data engineers?",
        "a": "Developers treat it as an application database: SQL for queries, transactions so related writes succeed or fail together, and indexes so repeated lookups stay fast. Data engineers use the same engine when JSON columns hold semi-structured payloads beside ordinary tables. Performance work and admin basics show how the database behaves as data grows. Labs and a portfolio project are where you apply that mix."
      },
      {
        "ref": 1,
        "q": "Why are many product teams adopting PostgreSQL?",
        "a": "It offers strict transactions, so an order, a payment, or a stock change does not half-apply, and it can keep JSON next to normal columns when a payload will not fit a rigid table. Indexes and performance work are how that combination stays responsive. The course covers SQL, JSON, transactions, indexes, performance, and admin basics. Extensions outside that list should be checked with the team."
      },
      {
        "ref": 2,
        "q": "Is prior SQL experience required for PostgreSQL?",
        "a": "It helps, and it is not stated as a formal entry rule. SQL is the first core skill, and the course continues into indexes, JSON, transactions, performance, and basic administration. If you have never written a SELECT, expect a steeper opening and mention that when you enquire. Comfort with logical conditions makes the later topics easier to follow."
      }
    ]
  },
  "seo": {
    "reference": "seo",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What SEO skills will I practise in the SEO course in {place}?",
        "a": "You practise keyword research, on-page optimisation, and technical SEO, then plan content around what a searcher is trying to find. Analytics is included so you can judge whether pages are earning visibility, and an introduction to link building covers how other sites point to yours. A portfolio project lets you run that same workflow on a sample site structure."
      },
      {
        "ref": 1,
        "q": "Does the course include content strategy for how search works now?",
        "a": "Content is a core topic: choosing keywords, shaping on-page structure, and planning pages around search intent. That planning is the durable part of content strategy. A separate module on AI writing tools or schema markup is not listed. If those details matter to you, ask what the current labs include before you join."
      },
      {
        "ref": 2,
        "q": "Who is a good fit for the SEO course?",
        "a": "It suits students, writers, freelancers, founders, and marketers who want to research keywords, repair on-page and technical issues, and plan content, rather than only talk about rankings. You should be comfortable reading a website and writing clearly. A marketing degree is not required. The team can say whether your background is a sensible place to start."
      }
    ]
  },
  "social-media-management": {
    "reference": "social-media-management",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What platforms and workflows does Social Media Management teach?",
        "a": "The listed skills are content planning, scheduling, community management, creatives, insights, and campaigns. Those are the workflows for running a brand on major social networks. The course outline does not freeze the syllabus to one app list. Ask which channels the exercises use, then you will build calendars, handle community replies, and read performance for that set."
      },
      {
        "ref": 1,
        "q": "How does this differ from paid Meta ads training?",
        "a": "This course is organic presence: planning posts, scheduling them, managing a community, producing creatives, and reading insights. Meta Campaigns is paid distribution through Ads Manager, with audiences, budgets, and A/B tests aimed at reach and conversions on Facebook and Instagram. Brands often need both, and they are different crafts. Choose this one when the goal is a channel people follow, not only an ad they are shown."
      },
      {
        "ref": 2,
        "q": "Can freelancers and small-business owners join?",
        "a": "The work matches what you would do for a client or your own brand: a content plan, a posting schedule, community replies, creatives, and a reading of insights. The portfolio project gives you a piece to show. An agency role is not a prerequisite. If writing for an audience is new, mention that when you enquire so the team can suggest a starting point."
      }
    ]
  },
  "linkedin-marketing-personal-branding": {
    "reference": "linkedin-marketing-and-personal-branding",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What do I improve in the LinkedIn marketing and personal branding course?",
        "a": "You tighten a profile so the right people can see what you do, then practise content written in a consistent brand voice. Networking and lead generation cover how you open conversations and carry them toward a useful next step. Analytics shows which posts and outreach draw a response. A portfolio project ties the profile, the writing, and the outreach into one plan."
      },
      {
        "ref": 1,
        "q": "Does this help B2B marketers, founders, and job seekers?",
        "a": "They use the same network for different outcomes. Job seekers rely on profile optimisation and content so their experience is easy to understand. Founders and B2B marketers use networking, lead generation, and a clear brand voice to start relevant conversations. Analytics shows what earns replies. You should be willing to write in public. The team can help you decide which of these goals to practise first."
      },
      {
        "ref": 2,
        "q": "What habits do learners practise in the LinkedIn course?",
        "a": "You build a routine you can repeat: keep the profile specific, publish in your own voice, and do networking or lead-generation outreach instead of posting at random. Analytics is the check, so you notice which messages earn views or replies and change the next one. The aim is a habit that continues after the course, not a single profile rewrite."
      }
    ]
  },
  "meta-campaigns": {
    "reference": "meta-campaigns",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What Meta ads skills does the Meta Campaigns course cover?",
        "a": "You work in Ads Manager on Facebook and Instagram campaigns. The skills are audiences, creatives, budgeting, A/B testing, and reporting. Conversion optimisation ties them together: who should see the ad, what the ad says, how spend is paced, which variant wins, and how you read the outcome. Tracking details that are not named in the course outline should be confirmed with the team."
      },
      {
        "ref": 1,
        "q": "Do the labs include Facebook and Instagram lead-generation campaigns?",
        "a": "The course is built around Facebook and Instagram ads, covering audiences, creatives, budgets, and conversion optimisation. Lead-oriented campaigns use that same structure: choose who should see the ad, prepare the creative, set a budget, test variants, and read reporting to see whether people took the action you wanted. Confirm the exact campaign objectives used in the labs when you enquire."
      },
      {
        "ref": 2,
        "q": "Who should join Meta Campaigns training in {place}?",
        "a": "It fits people who will run or commission paid social ads: performance marketers, founders of product brands, agency staff, and marketing learners who want a specialism past organic posting. Comfort with numbers matters, because budgeting, A/B tests, and reporting are central. Earlier ads experience helps and is not assumed. If you are coming from social media management, the team can help you judge the jump."
      }
    ]
  },
  "hubspot-crm": {
    "reference": "salesforce-administrator",
    "directMatch": false,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is HubSpot CRM a sensible no-code career option?",
        "a": "HubSpot CRM is aimed at people who manage sales pipelines without writing code. Practice covers contacts, deals, pipelines, automation, email, and reports, so you learn to keep records current and see how deals are moving. That is configuration and process work, closer to sales operations than to software engineering. Placement assistance is available, and Jobzenter does not guarantee a job."
      },
      {
        "ref": 1,
        "q": "Who should join HubSpot CRM training in {place}?",
        "a": "Sales coordinators, operations staff, and graduates who expect to run a CRM rather than write code are the usual fit. Comfort with spreadsheets and everyday business email is enough to begin, and an existing HubSpot login is not required. It helps if you already know what a contact and a deal represent. The team can suggest a starting point when you enquire."
      },
      {
        "ref": 2,
        "q": "Does this cover HubSpot pipelines, automation, and reports?",
        "a": "Contacts, deals, pipelines, automation, email, and reports are the listed skills. You follow a deal from stage to stage, set automation that can update a record or send an email, and use reports to summarise how the pipeline is moving. Visual app-building tools are not named in the course outline. Ask the team if your sessions go beyond those topics."
      }
    ]
  },
  "salesforce-administrator": {
    "reference": "salesforce-administrator",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Is Salesforce Administrator a practical no-code route into IT?",
        "a": "Most of the work is declarative configuration. You use the Salesforce UI, users and profiles, Sales Cloud, Flows, reports, and security to shape how an org behaves, without writing Apex. A Flow can update records or walk a user through steps when data changes. That skill set is aimed at CRM administration. Placement help is offered, and employment is not assured."
      },
      {
        "ref": 1,
        "q": "Who should join Salesforce Administrator training in {place}?",
        "a": "Operations staff, BPO executives, MBA graduates, and freshers who want enterprise CRM work without a coding background are typical learners. You should be ready to learn software screens and business rules such as who can see a record. Prior programming is not required. If you are choosing between administration and development, ask the team which starting point matches your experience."
      },
      {
        "ref": 2,
        "q": "Does the course include Salesforce Flows and Lightning App Builder?",
        "a": "Flows are listed, so you practise automation that reacts to record changes and can collect information on a screen. Users and profiles, Sales Cloud, reports, and security are covered with the Salesforce UI. Lightning App Builder, the drag-and-drop tool for Lightning pages, is not named among the topics. Check with the team if page design is included."
      }
    ]
  },
  "salesforce-developer": {
    "reference": "salesforce-developer",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which programming skills does the Salesforce Developer course teach?",
        "a": "You code in Apex, a Java-like language that runs on the platform, and write triggers that fire when records are inserted, updated, or deleted. SOQL reads that data from inside Apex. Lightning Web Components form the user interface and are written with JavaScript. APIs cover how the org exchanges data with other systems, and deployment covers moving that work between environments."
      },
      {
        "ref": 1,
        "q": "Do I need Salesforce administration basics before development?",
        "a": "Objects, relationships, and security explain the data that Apex changes, so those ideas should be familiar before triggers and SOQL. You do not have to finish a full administrator path first, but someone who has never opened a Salesforce org will find the code hard to place. The team can suggest whether to begin with administration or enter development now."
      },
      {
        "ref": 2,
        "q": "Which roles rely on Apex and Lightning Web Components?",
        "a": "These skills match Salesforce developer and CRM technical consultant work, where you build features in Apex and Lightning Web Components instead of only clicking through setup. Career Lab includes resume building, interview preparation, and mock interviews, and Jobzenter offers placement assistance. That support does not guarantee a job. Ask about current demand for these roles when you enquire."
      }
    ]
  },
  "ielts": {
    "reference": "ielts-general",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Who should take IELTS General Training instead of Academic?",
        "a": "General Training is intended for migration, work, and many training routes below a university degree. Academic is the module most degree programmes request. Listening and Speaking are the same in both, while Reading and Writing are not. Sit General Training only if the body that asked you for IELTS names that module. Jobzenter does not guarantee a band score."
      },
      {
        "ref": 1,
        "q": "How do Reading and Writing differ in IELTS General Training?",
        "a": "Listening and Speaking follow the same pattern as the Academic test. General Training Reading uses practical texts such as notices, workplace handbooks, and general articles rather than academic papers. Writing Task 1 is a letter, formal, semi-formal, or informal, not a chart description. Task 2 remains an essay. Band strategies in class are aimed at those General Training task types."
      },
      {
        "ref": 2,
        "q": "Do sessions include mock Speaking interviews and writing review?",
        "a": "Mock tests sit alongside Listening, Reading, Writing, and Speaking. You draft the letters and Task 2 essays used in General Training, and you practise the Speaking test, a short interview scored for fluency, vocabulary, grammar, and pronunciation. Mentors lead that practice. How each attempt is reviewed should be confirmed on enquiry, and a band result is not promised."
      }
    ]
  },
  "english-language": {
    "reference": "english-language",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What levels does the English Language course move through?",
        "a": "The course is organised as successive levels that build confidence and fluency in everyday English. Work covers vocabulary, grammar, listening, speaking, reading, and writing, starting from clearer sentences and moving toward longer talk and short writing. Official names for each level are not published in the course outline. Staff can suggest where you should begin."
      },
      {
        "ref": 1,
        "q": "Can students from Tamil-medium or regional-medium schools cope here?",
        "a": "Students from regional-medium schools can cope if they already follow simple spoken English in class. Early work stays with vocabulary, basic grammar, and short speaking turns, so you are not asked to give a long talk immediately. The course outline does not say that lessons are taught in another language. Share your school background with the team and they can advise where to start."
      },
      {
        "ref": 2,
        "q": "How does this compare with the Spoken English course?",
        "a": "English Language works across vocabulary, grammar, listening, speaking, reading, and writing, so progress is broad and stepwise. Spoken English stays on the spoken side: fluency, pronunciation, conversation, interview English, and meetings. Pick the broader course if grammar and writing still need attention, and the speaking course if you can already write but freeze when you speak. Staff can help you choose."
      }
    ]
  },
  "corporate-communication": {
    "reference": "corporate-communication",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "Which workplace communication skills are practised in this course?",
        "a": "Business writing, email, presentations, meetings, etiquette, and negotiation are the core. You learn to write a message a colleague can act on, shape a short presentation, take part in a meeting without losing the point, and negotiate when the other person wants a different result. Etiquette covers professional conduct in those settings. This is workplace communication, not a general grammar class."
      },
      {
        "ref": 1,
        "q": "Who should join Corporate Communication training in {place}?",
        "a": "It fits people who already work in English and want to sharpen client and team communication: professionals, team leads, and staff who present or negotiate. Final-year students can join if they can hold a straightforward conversation and are preparing for interviews. It is a poor first step if you still need basic grammar. The team can point you to the right course."
      },
      {
        "ref": 2,
        "q": "Will I practise role-plays and have presentations reviewed?",
        "a": "Presentations, meetings, business writing, and email are practised, not only described. You prepare a short talk, revise workplace messages, and rehearse what you would say in a meeting, with etiquette and negotiation in the same exercises. The course outline does not specify a formal role-play format or a fixed review method. Ask how practice is critiqued when you enquire."
      }
    ]
  },
  "spoken-english": {
    "reference": "spoken-english",
    "directMatch": true,
    "layout": [
      "topic",
      "topic",
      "topic",
      "core-modules",
      "duration-batch"
    ],
    "items": [
      {
        "ref": 0,
        "q": "What speaking skills will I actually practise?",
        "a": "You spend the time speaking: fluency, pronunciation, and conversation, plus interview English and the language used in meetings. Professional grammar is applied so sentences sound clear in those situations, and confidence comes from repeating real turns rather than silent exercises. The aim is everyday and workplace speech. It is not an exam-writing course."
      },
      {
        "ref": 1,
        "q": "Are Spoken English classes held in small interactive groups?",
        "a": "Teaching is mentor-led and depends on learners speaking, because pronunciation, conversation, and meeting language improve only when you talk. The course outline does not publish a class size, and it does not state whether a group meets in person or remotely. Ask about group size and the format currently open, and the team will confirm both."
      },
      {
        "ref": 2,
        "q": "Can someone who hesitates to speak English still join as a beginner?",
        "a": "You can join while you still hesitate, as long as you can make simple sentences and follow a short instruction. Practice targets fluency, pronunciation, conversation, interview English, and meetings, and confidence is built by speaking often. Nobody is expected to sound polished in the first session. If basic grammar is still shaky, staff may suggest English Language first."
      }
    ]
  }
};

export default COURSE_FAQ_SETS;
