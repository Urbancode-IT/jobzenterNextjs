import { SITE_EMAIL, SITE_PHONE } from "./site.js";

/**
 * Home-page FAQs, written separately for each location version.
 *
 *   "/"             -> Chennai (city-wide search intent)
 *   "/pallikaranai" -> Pallikaranai (campus / local search intent)
 *
 * Rules:
 *  - Jobzenter has ONE physical campus: Pallikaranai, Chennai.
 *  - No job, salary, placement-percentage or internship promises.
 *  - Class mode, batch timing and fees are never stated as facts — learners
 *    are told to confirm them when they enquire.
 *  - The same arrays feed the visible FAQ section AND the FAQPage JSON-LD.
 */

const ADDRESS =
  "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100";

export const CHENNAI_HOME_FAQS = [
  {
    q: "Why choose Jobzenter for IT training in Chennai?",
    a: `Jobzenter combines mentor-led IT courses, hands-on project work, Career Lab preparation and placement assistance in one place. Our campus is in Pallikaranai, Chennai, and you can compare 67 course pages across 14 categories before you enquire. Outcomes depend on your effort, skills and the hiring market, so we never promise a job.`,
  },
  {
    q: "Which IT courses can I learn at Jobzenter in Chennai?",
    a: "Jobzenter offers courses in Full Stack Development, Software Testing, Cloud & DevOps, AI & Data Science, Data Engineering, Programming Languages, Databases, UI/UX Design, Cybersecurity & Networking, Digital Marketing, CRM, Automation, Spoken Languages and Healthcare. Open any category page to see the individual courses.",
  },
  {
    q: "Do you offer Full Stack Development training in Chennai?",
    a: "Yes. Full Stack tracks include MERN, MEAN, Java Full Stack, Python Full Stack, .NET with Angular, React.js, Next.js and Angular, plus AI-focused Full Stack programmes. Each course page lists the topics covered so you can pick the stack that matches your goal.",
  },
  {
    q: "Which Java and Python courses are available in Chennai?",
    a: "You can start with Core Java or Core Python and move on to Advanced Java, Advanced Python, or the Java and Python Full Stack programmes. Data Structures and Algorithms (DSA) is also available as a separate course for problem-solving practice.",
  },
  {
    q: "Can I learn Data Analytics, AI/ML or Generative AI at Jobzenter?",
    a: "Yes. The AI & Data Science category covers Data Analytics, Python for Data Analysts, Power BI, Tableau, SAS, R Programming, AI and ML, and Gen AI. Pick a course based on whether you want reporting and BI skills or model-building skills, then enquire for current batches.",
  },
  {
    q: "Is Data Engineering training available in Chennai?",
    a: "Jobzenter has Data Engineering courses on Microsoft Azure and on Google Cloud (GCP). They suit learners who are comfortable with SQL and basic programming, so you can also pair them with our Database or Python courses.",
  },
  {
    q: "What Software Testing and Automation Testing courses do you have?",
    a: "The Software Testing category includes Selenium, Playwright, Java for Test Automation and TypeScript. These sit alongside manual testing fundamentals, so you can progress from test design and bug reporting to automation frameworks.",
  },
  {
    q: "Do you teach Cloud Computing and DevOps in Chennai?",
    a: "Yes. Cloud & DevOps covers AWS, Microsoft Azure, Google Cloud, DevOps, Kubernetes, Jenkins and Terraform. Choose a single platform to begin with, or combine cloud with DevOps tooling for deployment and automation skills.",
  },
  {
    q: "How long are the courses and what are the prerequisites?",
    a: "Durations are shown on each course page where available, and they vary by course. Prerequisites also differ: some courses start from the basics, while advanced tracks expect prior programming or domain knowledge. Our team can confirm the right starting point when you enquire.",
  },
  {
    q: "Can freshers and non-IT graduates join your courses?",
    a: "Freshers, final-year students, job seekers, career switchers and working professionals can all enquire. If you come from a non-IT background, our team can suggest a beginner-friendly starting course instead of an advanced one.",
  },
  {
    q: "Will I work on projects during the training?",
    a: "Training is practice-focused, with assignments, labs and project-style work so you apply concepts instead of only reading theory. Each course page lists its modules and project areas so you know what to expect before joining.",
  },
  {
    q: "What is Jobzenter Career Lab?",
    a: "Career Lab is our career-preparation space with four parts: interview preparation, mock interviews, resume building and placement preparation. You can use it alongside a technical course to get ready for hiring rounds.",
  },
  {
    q: "Do you provide placement assistance, and is a job guaranteed?",
    a: "We provide placement assistance such as resume guidance, interview preparation and referrals when suitable openings are available. A job, company or salary is not guaranteed because hiring decisions rest with employers.",
  },
  {
    q: "How can Jobzenter help with my resume and interviews?",
    a: "Our resume-building support helps you present your skills and projects clearly, and the interview-preparation and mock-interview sessions let you practise technical and HR rounds before real interviews. See the Career Lab pages for details.",
  },
  {
    q: "Do you offer internships?",
    a: "Internship opportunities are not promised as part of any course. If an internship or project exposure is available for a particular programme, our team will tell you at the time of enquiry.",
  },
  {
    q: "Are classes online or in a classroom?",
    a: "Our physical campus is in Pallikaranai, Chennai. Because class mode and batch timings can change from one batch to another, please confirm whether classroom, online or blended options are open for your chosen course when you enquire.",
  },
  {
    q: "How do I enrol or book a free counselling call?",
    a: `Choose a course, click Enquire or request the brochure, and our team will call you with batch details and next steps. You can also call ${SITE_PHONE} or write to ${SITE_EMAIL}.`,
  },
  {
    q: "Where is the Jobzenter campus in Chennai?",
    a: `Jobzenter's only physical campus is at ${ADDRESS}. We welcome learners from across Chennai; please call ${SITE_PHONE} or use the Reach Us page before visiting so we can guide you on timings.`,
  },
];

export const PALLIKARANAI_HOME_FAQS = [
  {
    q: "Why choose Jobzenter for IT training in Pallikaranai?",
    a: `Learners who live or work in and around Pallikaranai can study at a campus close to home, with mentor-led courses, project practice, Career Lab and placement assistance under one roof. The address is ${ADDRESS}. Results depend on your effort and the hiring market, so no job is promised.`,
  },
  {
    q: "Where exactly is Jobzenter in Pallikaranai?",
    a: `Jobzenter is at ${ADDRESS}. Call ${SITE_PHONE} or use Reach Us for directions and visiting hours before you come.`,
  },
  {
    q: "Which nearby areas is the Pallikaranai campus close to?",
    a: "The campus is in Kamakoti Nagar, Pallikaranai, close to Medavakkam, Perumbakkam, Madipakkam and the OMR stretch around Sholinganallur. Jobzenter has only this one campus, so please check travel time and batch timings with our team.",
  },
  {
    q: "What IT courses are available at the Pallikaranai campus?",
    a: "The campus programmes cover Full Stack Development, Software Testing, Cloud & DevOps, AI & Data Science, Data Engineering, Programming Languages, Databases, UI/UX, Cybersecurity & Networking, Digital Marketing, CRM, Automation, Languages and Healthcare. Each category page lists the individual courses.",
  },
  {
    q: "Can I join a Full Stack course in Pallikaranai?",
    a: "Yes. You can enquire about MERN, MEAN, Java Full Stack, Python Full Stack, .NET with Angular, React.js, Next.js and Angular training. Compare the course pages first, then speak to our team about current batch openings.",
  },
  {
    q: "Do you teach Java and Python near Pallikaranai?",
    a: "Yes. Start with Core Java or Core Python, then go deeper with Advanced Java or Advanced Python, or choose the Java or Python Full Stack programme. DSA is also offered for coding-interview practice.",
  },
  {
    q: "Are Data Analytics, AI/ML and Gen AI courses offered here?",
    a: "The AI & Data Science category includes Data Analytics, Python for Data Analysts, Power BI, Tableau, SAS, R Programming, AI and ML, and Gen AI. Enquire to find which one fits your current skills and career plan.",
  },
  {
    q: "Is there Data Engineering training at Jobzenter Pallikaranai?",
    a: "We list Data Engineering with Microsoft Azure and Data Engineering with GCP. They work best if you already know SQL and some programming, and you can strengthen those with our Database and Python courses first.",
  },
  {
    q: "Where can I learn Selenium or Playwright automation testing in Pallikaranai?",
    a: "Our Software Testing category covers Selenium, Playwright, Java for Test Automation and TypeScript, with manual testing basics for those starting from scratch. Our team can tell you which batch suits your experience.",
  },
  {
    q: "Do you offer Cloud and DevOps training at the Pallikaranai campus?",
    a: "Yes. You can enquire about AWS, Microsoft Azure, Google Cloud, DevOps, Kubernetes, Jenkins and Terraform. Beginners usually start with one cloud platform and then add DevOps tools.",
  },
  {
    q: "How long does a course take and what do I need before joining?",
    a: "Duration is shown on the course page where available and varies by programme. Some courses begin with fundamentals while advanced ones assume prior knowledge. Visit the campus or call us to confirm the right level for you.",
  },
  {
    q: "I am a fresher or from a non-IT background. Can I still join?",
    a: "Yes, you can enquire. Freshers, graduates, job seekers, career switchers and working professionals are all welcome to discuss options, and our team will suggest a beginner-friendly starting point where needed.",
  },
  {
    q: "What kind of project work will I do?",
    a: "Courses include hands-on labs, assignments and project-style tasks. The exact modules are listed on every course page, and our mentors guide you through the practical work step by step.",
  },
  {
    q: "What does Career Lab at the Pallikaranai campus include?",
    a: "Career Lab covers interview preparation, mock interviews, resume building and placement preparation. Learners can use these sessions alongside any technical course to prepare for real hiring rounds.",
  },
  {
    q: "Is placement assistance available, and is a job guaranteed?",
    a: "Placement assistance includes resume guidance, interview preparation and referrals when suitable openings exist. Jobzenter does not guarantee a job, company or salary because employers make the final hiring decision.",
  },
  {
    q: "Do you arrange mock interviews and resume reviews?",
    a: "Yes. Mock interviews and resume-building support are part of Career Lab. Ask our team how to schedule them around your course timings.",
  },
  {
    q: "Do you offer internships, and can I attend online or in the classroom?",
    a: "Internships are not promised with any course, and our team will say if one is available for your programme. For class mode, the campus is in Pallikaranai, but classroom, online or blended options differ by batch, so please confirm when you enquire.",
  },
  {
    q: "How do I visit the campus or book a counselling session?",
    a: `Call ${SITE_PHONE}, email ${SITE_EMAIL}, or fill in the enquiry form on any course page. Our team will share batch details and help you plan a campus visit.`,
  },
];

export const HOME_FAQS_BY_LOCATION = {
  chennai: CHENNAI_HOME_FAQS,
  pallikaranai: PALLIKARANAI_HOME_FAQS,
};
