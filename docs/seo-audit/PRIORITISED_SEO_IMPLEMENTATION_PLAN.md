# Prioritised SEO Implementation Plan

**Stage:** 1 complete (audit docs only — **no code changes in this stage**)  
**Domain:** https://jobzenter.in  
**Branch:** Pallikaranai only  
**Constraint:** Content/SEO only — no UI redesign, no form/API/tracking changes, no deploy without approval.

---

## Highest-impact opportunities (approve to unlock Stage 3)

### Immediate trust & conversion (before more keywords)
1. **Align placement language sitewide** — assistance ≠ guarantee; fix Career Lab `100+ companies` / `4–8 weeks`; fix About `100%` stats.  
2. **Homepage H1 + meta + Why Choose / FAQ** — Pallikaranai clarity + honest CTAs (`Enquire Now`).  
3. **Restore unique course FAQs** — stop `DEFAULT_COURSE_FAQS` overwrite (content accuracy + SEO).  
4. **Remove Urbancode string** from Java Full Stack copy.  
5. **Reach Us H1/local FAQs** — strengthen Pallikaranai contact intent.

### Organic growth
6. **P0 course/category unique intros + metadata** (FS, Testing, Cloud, Data; MERN, Java FS, Python FS, Selenium, AWS, Power BI, Data Analytics).  
7. **Differentiate `/placement` vs `/career-lab/placement-preparation`**.  
8. **Proposed new page:** `/it-training-institute-in-pallikaranai` (await approval).  
9. **Blog refresh + 2–3 P0 articles** after money pages stabilise.  
10. **GSC/GA4 access** for measurement baseline.

---

## Implementation batches (after approval)

| Batch | Scope | Files likely touched (indicative) |
|------:|-------|-----------------------------------|
| 1 | Homepage | `page.js`, `HeroSection.jsx`, `FaqSection.jsx`, `WhyChooseUs` home copy, Success/Reviews text if verified |
| 2 | Courses hub + P0 categories/courses + FAQ system fix | `coursesData.js`, `defaultCourseFaqs.js`, `courseCategories.js`, `[seoSlug]/page.js`, `Questions.jsx` |
| 3 | Placement + Career Lab | `placement/*`, `career-lab/**` |
| 4 | Reach Us + About trust stats + local copy | `reach-us/*`, `ReachUs.jsx`, `aboutus/*` |
| 5 | Blogs + approved new pages | `blogs/**`, new route if approved |

**Branching:** Feature branch only; no production push/deploy until you approve.

---

## Explicit non-goals this programme
- UI/colour/layout/animation changes  
- Study Abroad expansion  
- Invented fees, salaries, guarantees  
- Multi-branch pages  
- Duplicate GA4/GTM  
- Changing form fields or CRM behaviour  

---

## Documentation produced (Stage 1)

| # | File |
|---|------|
| 1 | `VERIFIED_BUSINESS_INFORMATION.md` |
| 2 | `COMPLETE_URL_INVENTORY.csv` |
| 3 | `SEO_KEYWORD_MAPPING.csv` |
| 4 | `HOMEPAGE_CONTENT_AUDIT.md` |
| 5 | `SERVICE_AND_COURSE_CONTENT_AUDIT.md` |
| 6 | `CAREER_AND_JOB_CONTENT_AUDIT.md` |
| 7 | `COMPETITOR_SEO_ANALYSIS.md` |
| 8 | `GSC_ANALYSIS.md` |
| 9 | `GA4_CONVERSION_ANALYSIS.md` |
| 10 | `LOCAL_SEO_ANALYSIS.md` |
| 11 | `EEAT_AND_TRUST_GAP_ANALYSIS.md` |
| 12 | `FAQ_RESEARCH.md` |
| 13 | `CONTENT_CLUSTER_PLAN.md` |
| 14 | `BLOG_CONTENT_AUDIT_AND_CALENDAR.md` |
| 15 | `NEW_PAGE_OPPORTUNITY_REPORT.md` |
| 16 | `HUMAN_VERIFICATION_REQUIRED.md` |
| 17 | `PRIORITISED_SEO_IMPLEMENTATION_PLAN.md` (this file) |

All under `docs/seo-audit/`.

---

## Approval checklist (reply with what to implement)

- [ ] **Batch 1** Homepage content/metadata  
- [ ] **Batch 2** Course FAQ fix + P0 course/category copy  
- [ ] **Batch 3** Placement / Career Lab honesty + differentiation  
- [ ] **Batch 4** Reach Us / About trust cleanup  
- [ ] **New page** Pallikaranai institute landing — yes / no  
- [ ] **Career Lab hub** `/career-lab` — yes / no  
- [ ] Confirm items in `HUMAN_VERIFICATION_REQUIRED.md` you can clear now  

---

## Success criteria reminder
Stage 1 is complete when audits exist with **actual replacement copy**, keyword map, competitor/local/trust gaps, and this plan — then **wait for approval** before Stage 3 implementation.
