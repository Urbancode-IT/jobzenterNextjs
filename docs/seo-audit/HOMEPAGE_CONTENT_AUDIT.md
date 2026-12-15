# Homepage Content Audit

**URL:** https://jobzenter.in/  
**File:** `src/app/page.js` + hero/section components  
**Priority:** P0  
**Status:** Stage 1 — proposed replacement content only (not implemented)

---

## Current search intent
Commercial + local brand: IT training institute in Chennai / Pallikaranai with placement assistance and Career Lab support.

## Current vs proposed metadata

| Field | Current | Proposed |
|--------|---------|----------|
| Title | Jobzenter \| IT Training Institute & Placement Assistance in Chennai | Jobzenter \| IT Training Institute in Pallikaranai, Chennai |
| Meta description | Jobzenter is an IT training institute in Pallikaranai, Chennai offering practical courses, interview preparation, resume support, and placement assistance for freshers and working professionals. | Hands-on IT courses in Pallikaranai, Chennai — Full Stack, Testing, Cloud, Data & more — plus interview prep, resume support and placement assistance. Enquire with Jobzenter. |
| H1 | IT Training in Chennai. Get Trained & Career-Ready. | IT Training in Pallikaranai, Chennai |
| Hero sub | Jobzenter in Pallikaranai offers practical IT courses, real projects, interview preparation, and placement assistance for freshers and working professionals. | Practical IT courses, live projects, Career Lab support and placement assistance for freshers and working professionals at Jobzenter, Pallikaranai. |
| Primary CTA | Enroll Now | Enquire Now *(wording only; same modal)* |
| Secondary CTA | Explore Courses | Explore Courses *(keep)* |

**Rationale:** H1 currently splits across two lines and underuses Pallikaranai. Title can lead with locality without stuffing. CTA “Enquire Now” matches actual form behaviour better than “Enroll Now” when fees/batches need human confirmation.

---

## Section-by-section

### Demanding Courses / Trending Courses
- **Current weakness:** Duplicate subtitle (“Explore the most trusted…”).
- **Proposed Demanding Courses sub:** `Popular programmes learners enquire about most.`
- **Proposed Trending Courses sub:** `Browse high-demand IT paths — then open a course page for syllabus and next steps.`

### Why Choose Us
- **Current risks:** “until you get hired by top companies”; “100% Live Interactive Learning” absolute claim.
- **Proposed card copy (text only; keep cards/layout):**
  1. **Placement Support & Industry Readiness** — `Structured placement assistance with resume guidance, interview prep and job referrals. Outcomes depend on skills, effort and hiring market conditions.`
  2. **Live Interactive Learning** — `Live mentor-led classes with real-time doubt clearing and project practice. Confirm current batch format when you enquire.`
  3. Keep mentorship card title; add short text if slot exists: `Guided support so you know what to practise next — from fundamentals to interview rounds.`

### Success Stories
- **Current:** CTC + employer names without verification path.
- **Proposed body:** `Learners use Jobzenter training and Career Lab support to prepare for real IT interviews.`
- **Action:** Pause or relabel unverified CTC/employer cards until business confirms each story (`HUMAN_VERIFICATION_REQUIRED.md`). Do not invent replacements.

### Student reviews
- Keep genuine reviews only. Soften or remove “Must Join… Top companies” style claims if not a verified Google review quote.

### FAQ (homepage)
Keep structure (6 items). Proposed rewrites:

1. **What does Jobzenter offer in Chennai?**  
   Jobzenter in Pallikaranai offers IT training across Full Stack, Software Testing, Cloud & DevOps, Data, UI/UX and related programmes, plus Career Lab (resume, interview, mock interviews) and placement assistance.

2. **Who are the courses for?**  
   Fresh graduates, job seekers, career switchers and working professionals who want practical, mentor-led IT skills. Confirm eligibility for a specific course when you enquire.

3. **Do you guarantee a job or salary?**  
   No. We provide training and placement assistance. Hiring decisions stay with employers and depend on your skills, preparation and market demand.

4. **Where is Jobzenter located?**  
   9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100. Call +91 90577 70577 or use Reach Us.

5. **How do I start?**  
   Explore Courses, open a programme page, then Enquire / brochure — our team responds with batch and counselling details.

6. **Is Career Lab separate from courses?**  
   Career Lab supports interview prep, resume building and placement readiness. Many learners use it alongside a training programme.

---

## Internal linking opportunities
- Hero → `/courses`, enquiry
- Why Choose → `/placement`, `/career-lab/interview-preparation`
- FAQ location → `/reach-us`
- Trending cards → existing course Chennai URLs (preserve)

## Verification before implementing
- Confirm live-class vs recorded policy wording.
- Confirm which Success Story CTCs/companies are publishable.
- Confirm Google review quotes used on homepage.
