import pg from "pg";
import { getDbConfig } from "./config.js";
import { wrapDbError } from "./errors.js";

const { Pool } = pg;

/**
 * Singleton PostgreSQL connection pool for the Next.js server.
 * Reusing a single pool avoids exhausting connections in serverless/edge contexts.
 */
let pool = null;

export function getPool() {
  if (pool === null) {
    const config = getDbConfig();
    const hasConnectionString = Boolean(config.connectionString);
    const hasPassword = Boolean(config.password);
    if (!hasConnectionString && !hasPassword) {
      const envHint =
        process.env.NODE_ENV === "production"
          ? " On Vercel: Project Settings > Environment Variables > add DATABASE_URL for Production, then Redeploy."
          : " Use .env.local or set DATABASE_URL / DB_* in your host Environment.";
      throw new Error("Database not configured. Set DATABASE_URL or DB_* variables." + envHint);
    }
    pool = new Pool(config);
  }
  return pool;
}

/**
 * Run a parameterized query using the shared pool.
 * @param {string} text - SQL query with $1, $2, ... placeholders
 * @param {Array} [params] - Query parameters
 * @returns {Promise<pg.QueryResult>}
 */
function isTransientDbError(err) {
  const message = String(err?.message || err?.cause?.message || "");
  const code = String(err?.code || "");
  return (
    /Connection terminated|ECONNRESET|ECONNREFUSED|ETIMEDOUT|timeout/i.test(message) ||
    ["ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "57P01"].includes(code)
  );
}

export async function query(text, params = []) {
  try {
    const client = getPool();
    return await client.query(text, params);
  } catch (err) {
    if (!isTransientDbError(err)) throw wrapDbError(err);
    try {
      const client = getPool();
      return await client.query(text, params);
    } catch (retryErr) {
      throw wrapDbError(retryErr);
    }
  }
}

/**
 * Get a client from the pool for transactions (begin/commit/rollback).
 * Caller must release the client when done: client.release().
 * @returns {Promise<pg.PoolClient>}
 */
export async function getClient() {
  try {
    return await getPool().connect();
  } catch (err) {
    throw wrapDbError(err);
  }
}

export default { getPool, query, getClient };
