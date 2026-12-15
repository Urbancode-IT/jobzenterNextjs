/**
 * Verified Jobzenter Google Business Profile rating.
 * Source: Google Maps listing "Jobzenter software training and placement"
 * Address matches Pallikaranai campus. Update when the live GBP changes.
 *
 * lastVerified: 2026-12-07
 */

export const GOOGLE_RATING = {
  rating: 4.9,
  reviewCount: 51,
  label: "Google",
  businessName: "Jobzenter software training and placement",
  mapsUrl:
    "https://www.google.com/maps/place/Jobzenter+software+training+and+placement/@12.9419617,80.2101612,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525d3dc0eec4a7:0xaab62661dc43cafc!8m2!3d12.9419617!4d80.2101612!16s%2Fg%2F11xlj8w_5r",
  lastVerified: "2026-12-07",
};

export function formatGoogleRatingText() {
  const { rating, reviewCount, label } = GOOGLE_RATING;
  return `${rating} out of 5 ${label} rating (${reviewCount} reviews)`;
}
