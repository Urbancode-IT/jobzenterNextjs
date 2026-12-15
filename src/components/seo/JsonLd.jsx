/**
 * Server-safe JSON-LD injector. Pass a plain object or array of objects.
 */
export default function JsonLd({ id = "json-ld", data }) {
  if (!data) return null;
  const payload = Array.isArray(data) ? data : [data];
  const filtered = payload.filter(Boolean);
  if (!filtered.length) return null;

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          filtered.length === 1 ? filtered[0] : filtered
        ),
      }}
    />
  );
}
