# SEO Changelog

**Branch:** `seo/stage3-content-batches`  
**Date:** 2026-12-08

## Added
- `src/app/it-training-institute-in-pallikaranai/page.js`
- `src/app/career-lab/page.js`
- Stage 1 audit pack under `docs/seo-audit/` (prior turn + this turn docs)

## Changed — Homepage / trust
- `src/app/page.js` — metadata
- `src/components/HeroSection.jsx` — H1, subtitle
- `src/components/HeroEnrollButton.jsx` — Enquire Now
- `src/components/FaqSection.jsx` — FAQ set
- `src/components/aboutus/WhyChooseUs.jsx` — home card copy
- `src/components/AboutSection.jsx` / `TopRatedCourse.jsx` / `SuccessSection.jsx` — section copy

## Changed — Courses
- `src/components/courses/coursesData.js` — FAQ merge logic; Urbancode fix; P0 descriptions
- `src/components/courses/defaultCourseFaqs.js` — honest defaults
- `src/components/courses/Questions.jsx` — accurate fallback FAQs
- `src/components/courses/courseCategories.js` — P0 category copy
- `src/components/courses/alignedCourses.js` — data analytics description
- `src/components/courses/CoursesPage.jsx` — hub intro
- `src/app/courses/page.js` — metadata
- `src/app/[seoSlug]/page.js` — category title template

## Changed — Placement / Career Lab
- `src/components/placement/HeroPlacement.jsx` — props + default copy
- `src/components/placement/WhatWe.jsx` — offer bullets
- `src/app/placement/page.js` / `layout.js`
- `src/app/career-lab/placement-preparation/page.js` / `layout.js`
- Interview / resume / mock heroes + page metadata
- `src/components/Navbar.jsx` — Career Lab hub + mock interviews links

## Changed — Local / About / Contact
- `src/components/reach-us/ReachUs.jsx` — H1/sub
- `src/app/reach-us/page.js` — metadata
- `src/components/aboutus/HeroAbout.jsx` — stats + quote
- `src/components/aboutus/WhoWeAre.jsx` — intro
- `src/app/aboutus/page.js` — metadata
- `src/app/sitemap.js` — new URLs
- `public/llms.txt` — new URLs
- `src/lib/seo/site.js` — site description Pallikaranai

## Not changed
- Form fields, APIs, CRM, GTM/GA4 IDs, UI design system, Study Abroad expansion, course URL slugs
