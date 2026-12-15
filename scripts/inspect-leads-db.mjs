import fs from "fs";
import path from "path";
import pg from "pg";

const envPath = path.resolve(".env.local");
const envExists = fs.existsSync(envPath);

if (envExists) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    if (!line || line.trim().startsWith("#")) continue;
    const i = line.indexOf("=");
    if (i <= 0) continue;
    const k = line.slice(0, i).trim();
    let v = line.slice(i + 1).trim();
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1);
    }
    if (!(k in process.env)) process.env[k] = v;
  }
}

function safeErrorMessage(err) {
  return String(err?.message || "")
    .replace(/postgresql:\/\/[^\s]+/gi, "[redacted]")
    .replace(/password\s*=\s*\S+/gi, "password=[redacted]")
    .slice(0, 300);
}

function redactUrl(url) {
  try {
    const u = new URL(url);
    return {
      protocol: u.protocol,
      host: u.hostname,
      port: u.port || "(default)",
      database: u.pathname.replace(/^\//, ""),
      hasUser: Boolean(u.username),
      hasPassword: Boolean(u.password),
    };
  } catch {
    return { parseError: true };
  }
}

const hasUrl = Boolean(process.env.DATABASE_URL?.trim());
const hasDbPassword = Boolean(process.env.DB_PASSWORD);
const hasDbHost = Boolean(process.env.DB_HOST);

const report = {
  envLocalExists: envExists,
  connectionMode: hasUrl
    ? "DATABASE_URL"
    : hasDbPassword || hasDbHost
      ? "DB_*"
      : "defaults-only-or-unconfigured",
  flags: {
    DATABASE_URL: hasUrl,
    DB_HOST: hasDbHost,
    DB_PORT: Boolean(process.env.DB_PORT),
    DB_USER: Boolean(process.env.DB_USER),
    DB_PASSWORD: hasDbPassword,
    DB_NAME: Boolean(process.env.DB_NAME),
    DB_SSL: Boolean(process.env.DB_SSL),
  },
  resolvedWithoutSecrets: hasUrl
    ? redactUrl(process.env.DATABASE_URL.trim())
    : {
        host: process.env.DB_HOST ?? "localhost",
        port: process.env.DB_PORT ?? "5434",
        user: process.env.DB_USER ?? "postgres",
        database: process.env.DB_NAME ?? "Jobzenter",
        passwordConfigured: hasDbPassword,
        ssl:
          (process.env.DB_HOST ?? "localhost") === "localhost" ||
          (process.env.DB_HOST ?? "localhost") === "127.0.0.1" ||
          process.env.DB_SSL === "false"
            ? false
            : true,
      },
};

console.log(JSON.stringify({ config: report }, null, 2));

let config;
if (hasUrl) {
  let connectionString = process.env.DATABASE_URL.trim();
  if (process.env.DB_SSL !== "false" && !connectionString.includes("sslmode=")) {
    connectionString +=
      (connectionString.includes("?") ? "&" : "?") + "sslmode=require";
  }
  config = {
    connectionString,
    ssl:
      process.env.DB_SSL === "false" ? false : { rejectUnauthorized: false },
    connectionTimeoutMillis: 8000,
  };
} else {
  const host = process.env.DB_HOST ?? "localhost";
  const isLocal = host === "localhost" || host === "127.0.0.1";
  config = {
    host,
    port: parseInt(process.env.DB_PORT ?? "5434", 10),
    user: process.env.DB_USER ?? "postgres",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "Jobzenter",
    ssl:
      isLocal || process.env.DB_SSL === "false"
        ? false
        : { rejectUnauthorized: false },
    connectionTimeoutMillis: 8000,
  };
}

const poolConfigured =
  Boolean(config.connectionString) || Boolean(config.password);

if (!poolConfigured && !hasUrl) {
  console.log(
    JSON.stringify(
      {
        connectivity: "blocked",
        reason:
          "App pool requires DATABASE_URL or DB_PASSWORD. Neither is set in .env.local / process env.",
        attemptedDefaults: report.resolvedWithoutSecrets,
      },
      null,
      2
    )
  );
}

const pool = new pg.Pool(config);
const migrate = process.argv.includes("--migrate");

try {
  const client = await pool.connect();
  try {
    const ping = await client.query(
      "SELECT current_database() AS db, current_user AS db_user, inet_server_port() AS server_port, version() AS version"
    );

    const tables = await client.query(
      `SELECT table_name
       FROM information_schema.tables
       WHERE table_schema = 'public'
         AND table_name = ANY($1::text[])
       ORDER BY table_name`,
      [["leads", "lead_events", "admin_users", "enquiries", "contact_messages"]]
    );
    const existing = tables.rows.map((r) => r.table_name);
    const before = {
      leads: existing.includes("leads"),
      lead_events: existing.includes("lead_events"),
      admin_users: existing.includes("admin_users"),
      enquiries: existing.includes("enquiries"),
      contact_messages: existing.includes("contact_messages"),
    };

    console.log(
      JSON.stringify(
        {
          connectivity: "ok",
          database: ping.rows[0].db,
          dbUser: ping.rows[0].db_user,
          serverPort: ping.rows[0].server_port,
          pgVersion: String(ping.rows[0].version).split(",")[0],
          tablesBefore: before,
        },
        null,
        2
      )
    );

    if (migrate) {
      const needed = ["leads", "lead_events", "admin_users"].filter(
        (t) => !before[t]
      );
      if (needed.length === 0) {
        console.log(
          JSON.stringify({
            migration: "skipped",
            reason: "leads, lead_events, and admin_users already exist",
          })
        );
      } else {
        const sqlPath = path.resolve("database/migrations/003_leads.sql");
        const sql = fs.readFileSync(sqlPath, "utf8");
        await client.query("BEGIN");
        try {
          await client.query(sql);
          await client.query("COMMIT");
        } catch (e) {
          await client.query("ROLLBACK");
          throw e;
        }

        const afterRes = await client.query(
          `SELECT table_name
           FROM information_schema.tables
           WHERE table_schema = 'public'
             AND table_name = ANY($1::text[])
           ORDER BY table_name`,
          [["leads", "lead_events", "admin_users"]]
        );
        const afterExisting = afterRes.rows.map((r) => r.table_name);
        console.log(
          JSON.stringify(
            {
              migration: "applied",
              createdOrEnsured: needed,
              tablesAfter: {
                leads: afterExisting.includes("leads"),
                lead_events: afterExisting.includes("lead_events"),
                admin_users: afterExisting.includes("admin_users"),
              },
            },
            null,
            2
          )
        );
      }
    }
  } finally {
    client.release();
  }
} catch (err) {
  console.log(
    JSON.stringify(
      {
        connectivity: "failed",
        errorCode: err.code || null,
        errorMessage: safeErrorMessage(err),
      },
      null,
      2
    )
  );
  process.exitCode = 1;
} finally {
  await pool.end().catch(() => {});
}
