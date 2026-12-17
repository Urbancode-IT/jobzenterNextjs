/**
 * Normalize PostgreSQL / node-pg errors so API responses never get an empty message.
 * Windows ECONNREFUSED often arrives with err.message === "".
 */
export function formatDbError(err, fallback = "Database error") {
  const message = String(err?.message || "").trim();
  const code = err?.code ? String(err.code) : "";

  if (message) return message;

  if (code === "ECONNREFUSED" || code === "ETIMEDOUT" || code === "ENOTFOUND") {
    if (process.env.DATABASE_URL) {
      return "Cannot connect to the configured PostgreSQL database.";
    }
    const host = process.env.DB_HOST || "localhost";
    const port = process.env.DB_PORT || "5434";
    return `Cannot connect to PostgreSQL at ${host}:${port}. Start the local database and retry.`;
  }

  if (code) return `${fallback} (${code})`;
  return fallback;
}

export function wrapDbError(err, fallback = "Database error") {
  const message = formatDbError(err, fallback);
  if (String(err?.message || "").trim() === message) return err;
  const wrapped = new Error(message);
  wrapped.code = err?.code;
  wrapped.cause = err;
  return wrapped;
}
