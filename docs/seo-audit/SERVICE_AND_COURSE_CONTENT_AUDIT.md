# Service & Course Content Audit

**Scope:** `/courses`, 14 category URLs (`*-course-in-chennai`), 67 course URLs (`*-training-in-chennai`)  
**Status:** Stage 1 — proposed content; not implemented  
**UI rule:** Content/metadata only; preserve layouts, cards, forms.

---

## Architecture summary
| Layer | Count | URL pattern |
|-------|------:|-------------|
| Courses hub | 1 | `/courses` |
| Categories | 14 | `/{segment}-course-in-chennai` |
| Courses | 67 | `/{slug}-training-in-chennai` |
| Legacy | many | `/courses/{slug}` → 301 |

**Data sources:** `courseCategories.js`, `coursesData.js`, `alignedCourses.js`, `[seoSlug]/page.js`

---

## Critical content-system issues (fix before Batch 2 polish)

1. **FAQ overwrite:** Export in `coursesData.js` replaces every course `faqData` with `DEFAULT_COURSE_FAQS` → unique FAQs never reach the live page.
2. **Factory-thin courses (~46):** Generic 3-module curricula and templated “Practical training in {highlight}” outcomes.
3. **Unverified student counts / ratings** shown in course heroes (e.g. high “students” integers).
4. **Slug/title mismatches:** `react-fullstack` labelled React Native; `ccnp-network` labelled CCNA.
5. **Urbancode string** still appears in at least one Java Full Stack about block — must remove.
6. **Default FAQ fallback** (`Questions.jsx`) lists programmes not in the live 67-course catalog.

---

## Courses hub — `/courses`

| Field | Current | Proposed |
|--------|---------|----------|
| Title | IT Courses in Chennai \| Jobzenter Training Programs | IT Courses in Chennai \| Full Stack, Testing, Cloud & More |
| Description | Browse Jobzenter IT courses… Pallikaranai. | Explore Jobzenter IT courses in Pallikaranai, Chennai — Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX, CRM and more. Open a category or course to enquire. |
| Intro (fit existing UI) | Explore practical IT training… | Choose a category below. Each programme page covers who it is for, what you practise, and how to enquire for batches in Pallikaranai. |

---

## Category pages — template improvements

**Current H1 pattern:** `{Category} Courses in Chennai`  
**Proposed H1 pattern:** `{Category} Courses in Chennai` *(keep; strong intent match)*  

**Proposed meta title pattern:** `{Category} Course in Chennai \| Jobzenter Pallikaranai`  
**Proposed meta description pattern:** `{Category} courses in Pallikaranai, Chennai at Jobzenter — hands-on training, mentor support and placement assistance. Compare programmes and enquire for current batches.`

### Priority category unique intros (replacement paragraphs)

**Full Stack** (`/full-stack-development-course-in-chennai`)  
Learn modern web stacks with projects you can show in interviews. Browse MERN, Java, Python and related full-stack paths, then enquire for Pallikaranai batch details.

**Software Testing** (`/software-testing-course-in-chennai`)  
Build QA and automation skills with Selenium, Playwright and related testing programmes. Aimed at freshers and testers who want practical lab work plus interview readiness.

**Cloud Computing** (`/cloud-computing-course-in-chennai`)  
Upskill in AWS, Azure, GCP and DevOps tooling with hands-on labs. Suitable for beginners entering cloud roles and professionals adding certification-oriented practice.

**AI & Data Science** (`/ai-and-data-science-course-in-chennai`)  
Explore analytics, Power BI, AI/ML and related data programmes. Focus on tools and projects used in entry-level and upskilling data roles — confirm syllabus when you enquire.

*(Remaining categories: rewrite `desc`/`tagline` uniquely in Batch 2 using same length constraints; avoid copy-paste city swaps.)*

---

## Priority course pages — proposed metadata + intros

### MERN — `/mern-stack-development-training-in-chennai`
- **Title:** MERN Stack Training in Chennai \| Jobzenter  
- **Description:** MERN Stack training in Pallikaranai, Chennai — MongoDB, Express, React and Node with projects, mentor support and placement assistance. Enquire for batches.  
- **H1:** Keep `{title} Training in Chennai` pattern.  
- **Intro:** Build full-stack apps with the MERN stack. Learn how front-end and back-end pieces connect, practise with projects, and use Career Lab support when you are interview-ready.

### Java Full Stack — `/java-fullstack-development-training-in-chennai`
- **Title:** Java Full Stack Training in Chennai \| Jobzenter  
- **Description:** Java Full Stack training in Pallikaranai — core Java to full-stack project work, interview prep support and placement assistance. Enquire with Jobzenter.  
- **Intro:** Train for Java-based full-stack roles with practical modules and portfolio-oriented work. Remove any Urbancode naming. Do not publish unverified student counts.

### Selenium — `/selenium-training-in-chennai`
- **Title:** Selenium Training in Chennai \| Automation Testing  
- **Description:** Selenium training in Pallikaranai, Chennai for automation testing — frameworks, practise labs and interview-oriented guidance. Enquire for current batches.  
- **Intro:** Learn Selenium automation with guided labs. Pair with Java-for-test-automation if you need language foundations. Placement assistance is available after training — not a job guarantee.

### Python Full Stack — `/python-fullstack-development-training-in-chennai`
- **Title:** Python Full Stack Training in Chennai \| Jobzenter  
- **Description:** Python Full Stack training in Chennai at Jobzenter Pallikaranai — web development practice, projects and career support. Enquire today.  

### AWS — `/aws-training-in-chennai`
- **Title:** AWS Training in Chennai \| Jobzenter Pallikaranai  
- **Description:** AWS training in Pallikaranai, Chennai — cloud fundamentals and hands-on labs with mentor support. Confirm certification track and batches when you enquire.  

### Power BI — `/power-bi-training-in-chennai`
- **Title:** Power BI Training in Chennai \| Jobzenter  
- **Description:** Power BI training in Pallikaranai — dashboards, data modelling practice and career-oriented guidance. Enquire for Jobzenter batch details.  

### Data Analytics — `/data-analytics-training-in-chennai`
- **Title:** Data Analytics Training in Chennai \| Jobzenter  
- **Description:** Data Analytics training in Chennai at Jobzenter — practical tools, project practice and placement assistance pathways. Enquire for syllabus and batches.  

---

## Course FAQ strategy (all courses)
Stop serving only `DEFAULT_COURSE_FAQS`. For each priority course, 4–6 unique FAQs covering:
1. Who the course is for  
2. Prerequisites  
3. What you practise (without inventing modules if unknown — point to enquire)  
4. Mode / location (Pallikaranai; confirm online options with team)  
5. Placement assistance vs guarantee  
6. How to enrol / enquire  

**Proposed shared accurate FAQ answer (placement):**  
`Jobzenter provides placement assistance such as resume guidance, interview preparation and job referrals where available. We do not guarantee a job, company or salary.`

---

## Batch 2 implementation order
1. Fix FAQ overwrite + Urbancode string + default FAQ catalog (technical/content accuracy).  
2. P0 categories (4) + P0 courses (8 listed above).  
3. Remaining categories.  
4. Factory courses: unique 120–180 word intros + FAQ; deepen modules only when business supplies syllabus.

## Do not change without approval
- URL slugs (even mismatched ones — document redirects first).  
- Card counts, layouts, enquiry forms, APIs.
