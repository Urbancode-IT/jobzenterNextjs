# E-E-A-T and Trust Gap Analysis

**Domain:** https://jobzenter.in  
**Stage:** 1 audit only

---

## What exists (use more clearly, do not invent)

| Signal | Where | Notes |
|--------|-------|-------|
| Physical campus NAP | Reach Us, Footer, `site.js` | Strong |
| Google rating 4.9 / 51 | Hero, Reach Us, `googleRating.js` | Strong; keep updated |
| Course catalogue breadth | 14 categories / 67 courses | Experience breadth — depth varies |
| Career Lab tools | Resume / interview / mock / placement prep | Differentiator |
| Placement assistance page | `/placement` with disclaimer FAQ | Good model when consistent |
| Team / students pages | `/our-team`, `/our-students` | Need content quality check at implement |
| Blogs | 11 articles | Mixed freshness |
| `llms.txt` | Honest “do not invent fees/guarantees” | Good for AI crawlers |

---

## Trust conflicts (fix in implementation)

| Issue | Location | Risk | Required action |
|-------|----------|------|-----------------|
| `100% Students Placed` / `100% Placement Rate` | About Us stats | High — contradicts placement FAQ | Remove or replace with verified figures |
| `30+ Partner Companies` | About Us | Medium | Verify or reword to “hiring network where available” |
| CTC + employer Success Stories | Homepage | High if unverified | Human verify each card |
| “Until you're hired” | Why Choose / Placement offer | Medium | Soften to assistance language |
| `100+ companies` FAQ | Career Lab placement-prep | High | Remove until verified |
| `4–8 weeks` typical placement | Career Lab FAQ | Medium | Verify or remove |
| Course `students` / `rating` heroes | Course pages | Medium | Verify or hide |
| Urbancode mention | Java FS about copy | High brand error | Delete |
| “Trusted by thousands” | About | Medium | Verify or soften |
| Absolute “100% live / no recorded” | Why Choose | Medium | Confirm policy |

---

## Missing evidence (business must supply)

1. Trainer profiles with real roles/years (optional pages — no UI redesign now).  
2. Verified student success stories with permission.  
3. Accurate batch modes (online / offline / hybrid).  
4. Partnership list suitable for public use.  
5. Classroom / campus photos with rights.  
6. Clarified Career Lab eligibility (students only vs public).  
7. Mock interview free vs paid policy.  

---

## GEO / AI answer readiness
- Consistent facts across home, about, reach-us, llms.txt, schema.  
- Prefer short direct answers in FAQs.  
- Avoid contradictory placement claims (AI systems surface conflicts).  

## Proposed trust wording standards
- Use **placement assistance**, never **guaranteed placement**, unless legal signs off.  
- Prefer **Google rating** as third-party signal over self-published %.  
- Attribute testimonials; prefer Google-sourced quotes when possible.
