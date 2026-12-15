# Google Search Console Analysis

**Status:** Access **not available** in this Cursor environment (no Search Console MCP / authorised API).

## What could not be analysed
- Total clicks / impressions / CTR / average position
- Top queries and landing pages
- Index coverage / crawl anomalies
- Device and country splits
- Query cannibalisation from GSC data

## Required for Stage 2+ measurement
1. Grant read-only Search Console access for property `https://jobzenter.in` (or domain property).
2. Confirm preferred property (URL-prefix vs domain).
3. Export last 28 days and 16 months performance CSVs when available.
4. Baseline snapshot before next content deployment.

## Interim organic signals (non-GSC)
- Site already has Chennai SEO URL architecture (`*-course-in-chennai`, `*-training-in-chennai`).
- Sitemap ~122 public URLs.
- GBP rating coded as 4.9 / 51 (local trust signal).
- Competitors (FITA Pallikaranai, Besant OMR/Pallikaranai area, Greens, Qmatrix) dominate local “training institute in Pallikaranai / Chennai” SERPs with dedicated branch pages and heavy placement messaging.

## Recommended GSC actions after access
1. Inspect index status of top money URLs (home, courses hub, top 10 courses, placement, reach-us).
2. Find high-impression / low-CTR titles for rewrite Batch 1–2.
3. Find positions 5–20 for quick-win content upgrades.
4. Monitor soft-404 / redirect chains from legacy `/courses/{slug}` → Chennai URLs.
