# FAQ and People-Also-Ask Research

**Method:** Site FAQ inventory + common SERP/PAA themes for Chennai IT training. No fabricated GSC queries (access unavailable).

---

## Site FAQ inventory

| Location | Status | Action |
|----------|--------|--------|
| Homepage `FaqSection` | 6 solid local/service Qs | Rewrite per HOMEPAGE audit |
| About page FAQs | Includes good address + softer placement | Align with assistance language |
| `/placement` FAQs | Guarantee disclaimer OK | Soften “final placement” wording |
| `/career-lab/placement-preparation` FAQs | Overclaims 100+ / 4–8 weeks | Rewrite to match `/placement` |
| Category FAQs (`courseCategories.js`) | Present | Deduplicate; keep unique |
| Course FAQs | **Overwritten by DEFAULT_COURSE_FAQS** | Restore unique FAQs |
| `Questions.jsx` default | Stale catalogue | Replace with accurate list or disable |
| Study Abroad FAQs | Exist | Deprioritized |

---

## High-value question themes by page type

### Homepage / institute
- What is Jobzenter?  
- Where is the institute in Chennai?  
- Which courses are popular for freshers?  
- Do you provide placement? Is it guaranteed?  
- Online vs classroom? **[VERIFY]**

### Course pages (template)
- Who is this course for?  
- Prerequisites?  
- Duration / batch timing? **[VERIFY per course]**  
- Certificate? **[VERIFY]**  
- Fees? → Direct to enquire (do not invent)  
- Placement after this course?

### Placement / Career Lab
- What does assistance include?  
- Eligibility?  
- Timeline?  
- Guarantee?  
- Resume + mock interview included?

### Local / Reach Us
- Exact address / PIN  
- Phone / WhatsApp  
- How to visit Pallikaranai campus  
- Enquiry response time **[VERIFY]**

---

## Sample proposed FAQs (ready to implement after approval)

### Shared accurate placement answer
**Q:** Do you guarantee placement?  
**A:** No. Jobzenter provides placement assistance — resume guidance, interview preparation and referrals when openings are available. Employers make hiring decisions.

### Selenium (example course)
1. **Who should take Selenium training?** — Freshers and testers who want automation practice with guided labs.  
2. **Do I need Java first?** — Basic programming helps; see also Java for test automation if you need foundations.  
3. **Is this classroom in Pallikaranai?** — Training is offered from our Pallikaranai campus; confirm current mode when you enquire.  
4. **Will I get a job after Selenium?** — We offer placement assistance, not a guaranteed job.

### Interview preparation
1. **What do mock/prep sessions cover?** — Common HR, technical and coding patterns for IT roles.  
2. **Can working professionals join?** — Confirm eligibility when you enquire.  
3. **Does prep guarantee an offer?** — No.

---

## Rules
- No FAQ only for word count.  
- No promise of FAQ rich results.  
- Remove repetitive Qs across `/placement` and Career Lab placement-prep.  
- Link answers to `/reach-us`, `/courses`, `/placement` where useful.
