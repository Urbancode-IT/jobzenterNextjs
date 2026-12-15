# Career & Job Content Audit

**Status:** Stage 1 — proposed content only  
**Confirmed services:** Placement assistance, Interview preparation, Resume building, Mock interviews, Placement preparation (Career Lab)

---

## URL map

| URL | Role | Cannibalisation risk |
|-----|------|----------------------|
| `/placement` | Main placement assistance | Medium vs Career Lab placement-prep |
| `/career-lab/placement-preparation` | Overlaps heavily with `/placement` | **High** — same H1/components, different FAQ |
| `/career-lab/interview-preparation` | Interview prep | Low |
| `/career-lab/resume-building` | Resume tool + page | Low |
| `/career-lab/mock-interviews` | Mock interviews | Low (weak nav presence) |

**Rule:** Never claim guaranteed employment, 100% placement, guaranteed salary, or guaranteed interview timelines unless legal/marketing confirms exact terms.

---

## `/placement`

### Current
- **Title:** Placement Assistance in Chennai \| Jobzenter Job Support  
- **H1:** Placement Services  
- **FAQ:** Correctly states no salary/company/outcome guarantee  
- **Risk bullets:** “Until You're Hired”; “partnered companies, MNCs”

### Proposed
| Field | Replacement |
|--------|-------------|
| Title | Placement Assistance in Chennai \| Jobzenter |
| Meta | Placement assistance in Pallikaranai, Chennai — resume guidance, interview preparation and job referrals for Jobzenter learners. Not a job guarantee. Enquire to start. |
| H1 | Placement Assistance in Chennai |
| Hero | Jobzenter helps trained candidates prepare for hiring processes through resume support, interview readiness and referral pathways where available. We support job seekers; employers make final hiring decisions. |
| CTA | Register for placement support *(keep Register behaviour)* |
| Form subtext | Share your details. Our team will explain next steps for placement assistance — timelines vary by profile and openings. |

**Proposed FAQ (replace risky answers; keep count suitable for UI):**
1. **What is included?** Resume guidance, interview preparation support and access to relevant openings when available.  
2. **Is a job guaranteed?** No. Assistance is not a guarantee of employment, company or salary.  
3. **Who can register?** Learners and candidates who meet programme criteria — confirm eligibility when you register.  
4. **How long does it take?** Timelines vary by skills, preparation and market openings.  
5. **Where are you based?** Pallikaranai, Chennai — see Reach Us for NAP and map.

---

## `/career-lab/placement-preparation` — critical fix

### Problem
Shares Placement Services UI with `/placement` but FAQ claims **100+ company tie-ups** and **4–8 weeks** typical timeline, with a weaker guarantee answer.

### Proposed strategy (needs approval)
**Option A (recommended):** Differentiate page as “how to prepare for placements” (process/checklist) and link to `/placement` for registration; rewrite FAQ to match `/placement` accuracy.  
**Option B:** Canonicalise one URL and soft-redirect the other (requires approval — URL change).

### Proposed metadata (Option A)
- **Title:** Placement Preparation Guide \| Jobzenter Career Lab  
- **Description:** Prepare for placements with Jobzenter Career Lab in Chennai — readiness checklist, interview focus areas and link to placement assistance. No job guarantee.  
- **H1:** Placement Preparation *(stop reusing “Placement Services”)*  
- **Remove** unverified “100+ companies” and fixed “4–8 weeks” until verified.

---

## `/career-lab/interview-preparation`

| Field | Current issue | Proposed |
|--------|---------------|----------|
| Hero | “ace”, “secure your dream role” | Practise HR, technical and coding interview patterns with structured guidance from Jobzenter Career Lab in Pallikaranai. |
| Title | Interview Preparation in Chennai \| Jobzenter Career Lab | Keep (strong) |
| Description | Long but OK | Interview preparation in Pallikaranai, Chennai — HR, technical and coding round practice with Career Lab support. Enquire to join. |
| CTA | Keep function | Soften label if needed: `Join preparation` / keep existing |

**Proposed FAQs:**
1. What rounds do you cover? — HR, technical and coding patterns commonly used in IT hiring. Exact focus depends on your target role.  
2. Is this only for Jobzenter students? — Confirm current eligibility when you enquire.  
3. Does this guarantee an offer? — No. Preparation improves readiness; employers decide.

---

## `/career-lab/resume-building`

| Field | Proposed |
|--------|----------|
| Title | Resume Builder & Guidance \| Jobzenter Career Lab |
| Description | Build a clearer IT resume with Jobzenter’s resume tools and guidance in Chennai. Use it with interview prep and placement assistance. |
| Hero | Create a professional resume you can refine with Career Lab guidance. A strong resume helps applications — it does not guarantee interviews or offers. |
| Remove | “instantly / secure your dream job today” absolute tone |

---

## `/career-lab/mock-interviews`

| Field | Proposed |
|--------|----------|
| Title | Mock Interviews in Chennai \| Jobzenter Career Lab |
| Description | Practise technical and HR interview rounds with Jobzenter mock interview sessions in Pallikaranai. Build confidence before real interviews. |
| Hero | Simulate real interview pressure with structured mock rounds. Feedback helps you improve answers and communication — not a placement guarantee. |
| CTA | Keep enrol/enquire behaviour; wording: `Book a mock interview` only if UI text slot allows |

**Note:** Schema/price “0.00 / free” must match actual policy — verify before keeping.

---

## Internal linking
- Placement ↔ Interview prep ↔ Resume ↔ Mock interviews  
- All Career Lab pages → `/reach-us` and `/courses`  
- Course pages → `/placement` with “assistance not guarantee” phrasing  

## Verification required
- Company partnership counts  
- Typical placement timelines  
- Mock interview pricing / free eligibility  
- Whether Career Lab is open to non-students
