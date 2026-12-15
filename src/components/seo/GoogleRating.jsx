import { GOOGLE_RATING, formatGoogleRatingText } from "@/lib/seo/googleRating";

/**
 * Consistent Google Business rating display.
 * Visual: uses existing Bootstrap utility classes only — no new CSS file.
 * Does not emit AggregateRating schema (policy-safe display only).
 */
export default function GoogleRating({ className = "", showLink = true }) {
  const { rating, reviewCount, mapsUrl } = GOOGLE_RATING;
  const text = formatGoogleRatingText();

  const inner = (
    <>
      <span className="text-warning" aria-hidden="true">
        ★★★★★
      </span>{" "}
      <strong>{rating}</strong>
      <span className="text-muted">
        {" "}
        / 5 Google · {reviewCount} reviews
      </span>
    </>
  );

  if (showLink) {
    return (
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`google-rating-badge text-decoration-none text-dark ${className}`.trim()}
        aria-label={text}
      >
        {inner}
      </a>
    );
  }

  return (
    <span className={`google-rating-badge ${className}`.trim()} aria-label={text}>
      {inner}
    </span>
  );
}
