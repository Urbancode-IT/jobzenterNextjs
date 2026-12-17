/**
 * Start the local Jobzenter PostgreSQL instance when it is down.
 * Safe no-op when a remote DATABASE_URL is configured, or when the DB is already reachable.
 */
import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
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

const databaseUrl = process.env.DATABASE_URL?.trim();
if (databaseUrl) {
  try {
    const host = new URL(databaseUrl).hostname;
    if (host && host !== "localhost" && host !== "127.0.0.1") {
      process.exit(0);
    }
  } catch {
    process.exit(0);
  }
}

const host = process.env.DB_HOST || "localhost";
const port = Number(process.env.DB_PORT || 5434);
const user = process.env.DB_USER || "postgres";
const password = process.env.DB_PASSWORD || "";
const database = process.env.DB_NAME || "Jobzenter";
const isLocal = host === "localhost" || host === "127.0.0.1";

if (!isLocal || (!password && !databaseUrl)) {
  process.exit(0);
}

function clientConfig() {
  if (databaseUrl) {
    return { connectionString: databaseUrl, ssl: false, connectionTimeoutMillis: 2500 };
  }
  return {
    host,
    port,
    user,
    password,
    database: "postgres",
    ssl: false,
    connectionTimeoutMillis: 2500,
  };
}

async function canConnect() {
  const client = new pg.Client(clientConfig());
  try {
    await client.connect();
    await client.query("SELECT 1");
    return true;
  } catch {
    return false;
  } finally {
    await client.end().catch(() => {});
  }
}

function portablePaths() {
  const home = os.homedir();
  return {
    bin: path.join(home, "pgsql-17", "pgsql", "bin"),
    data: path.join(home, "pgsql-17", "data"),
    log: path.join(home, "pgsql-17", "postgres.log"),
    pgCtl:
      process.platform === "win32"
        ? path.join(home, "pgsql-17", "pgsql", "bin", "pg_ctl.exe")
        : path.join(home, "pgsql-17", "pgsql", "bin", "pg_ctl"),
  };
}

function startPortablePostgres() {
  const paths = portablePaths();
  if (!fs.existsSync(paths.pgCtl) || !fs.existsSync(paths.data)) {
    return false;
  }

  const result = spawnSync(paths.pgCtl, ["-D", paths.data, "-l", paths.log, "start"], {
    encoding: "utf8",
    windowsHide: true,
  });

  if (result.status !== 0 && result.status !== null) {
    const output = `${result.stdout || ""}${result.stderr || ""}`.trim();
    if (!/already running|server is running/i.test(output)) {
      console.warn(`[local-db] pg_ctl start failed: ${output || result.status}`);
    }
  }
  return true;
}

async function waitUntilReady(attempts = 12) {
  for (let i = 0; i < attempts; i += 1) {
    if (await canConnect()) return true;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

const alreadyUp = await canConnect();
if (alreadyUp) {
  process.exit(0);
}

const started = startPortablePostgres();
if (!started) {
  console.warn(
    `[local-db] PostgreSQL is not reachable at ${host}:${port}. Start the local database, then reload /lead-admin.`
  );
  process.exit(0);
}

if (await waitUntilReady()) {
  console.log(`[local-db] PostgreSQL is ready on ${host}:${port} (${database}).`);
  process.exit(0);
}

console.warn(
  `[local-db] Tried to start PostgreSQL on ${host}:${port}, but it is still unreachable.`
);
process.exit(0);
