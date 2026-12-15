/**
 * Create Jobzenter DB (if needed) and apply SQL migrations.
 * Reads DB_* / DATABASE_URL from .env.local — never prints secrets.
 */
import fs from "fs";
import path from "path";
import pg from "pg";

const root = path.resolve(process.cwd());
const envPath = path.join(root, ".env.local");

if (fs.existsSync(envPath)) {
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

const host = process.env.DB_HOST || "localhost";
const port = Number(process.env.DB_PORT || 5434);
const user = process.env.DB_USER || "postgres";
const password = process.env.DB_PASSWORD || "";
const database = process.env.DB_NAME || "Jobzenter";

if (!password && !process.env.DATABASE_URL) {
  console.error("Missing DB_PASSWORD or DATABASE_URL in .env.local");
  process.exit(1);
}

const adminConfig = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: false }
  : { host, port, user, password, database: "postgres", ssl: false };

async function main() {
  console.log(`Connecting to ${host}:${port} as ${user}…`);
  const admin = new pg.Client(adminConfig);
  await admin.connect();

  if (!process.env.DATABASE_URL) {
    const exists = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [database]);
    if (!exists.rowCount) {
      await admin.query(`CREATE DATABASE "${database.replace(/"/g, '""')}"`);
      console.log(`Created database ${database}`);
    } else {
      console.log(`Database ${database} already exists`);
    }
  }
  await admin.end();

  const app = new pg.Client(
    process.env.DATABASE_URL
      ? { connectionString: process.env.DATABASE_URL, ssl: false }
      : { host, port, user, password, database, ssl: false }
  );
  await app.connect();
  await app.query("SELECT 1");
  console.log("App DB connection OK");

  const migrationsDir = path.join(root, "database", "migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    process.stdout.write(`Applying ${file}… `);
    await app.query(sql);
    console.log("ok");
  }

  const tables = await app.query(
    `SELECT table_name FROM information_schema.tables
     WHERE table_schema = 'public'
       AND table_name IN ('leads','lead_events','admin_users','enquiries','contact_messages')
     ORDER BY table_name`
  );
  console.log("Tables:", tables.rows.map((r) => r.table_name).join(", ") || "(none)");
  await app.end();
  console.log("Local DB setup complete.");
}

main().catch((err) => {
  console.error("Setup failed:", err.message);
  process.exit(1);
});
