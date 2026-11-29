import crypto from "crypto";
import { isScryptHash, verifyPassword } from "@/server/security/passwordHash.js";

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const ADMIN_ROLES = new Set(["compiler-admin", "lead-admin", "super-admin"]);

function getTokenSecret() {
  return String(process.env.COMPILER_ADMIN_TOKEN_SECRET || "").trim();
}

function getAdminId() {
  return String(process.env.COMPILER_ADMIN_ID || "").trim();
}

function getAdminPassword() {
  return String(process.env.COMPILER_ADMIN_PASSWORD || "");
}

function getAdminPasswordHash() {
  return String(process.env.COMPILER_ADMIN_PASSWORD_HASH || "").trim();
}

function timingSafeEqualString(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  if (left.length !== right.length) {
    // Still compare to reduce timing leaks on length mismatch paths
    crypto.timingSafeEqual(left, left);
    return false;
  }
  return crypto.timingSafeEqual(left, right);
}

/**
 * Verify admin username/password against server env.
 * Supports plaintext COMPILER_ADMIN_PASSWORD or scrypt COMPILER_ADMIN_PASSWORD_HASH.
 * @returns {Promise<{ ok: true, adminId: string, role: string } | { ok: false, error: string, status: number }>}
 */
export async function verifyAdminCredentials(id, password) {
  const expectedId = getAdminId();
  const expectedPassword = getAdminPassword();
  const passwordHash = getAdminPasswordHash();

  if (!expectedId || (!expectedPassword && !passwordHash) || !getTokenSecret()) {
    return {
      ok: false,
      status: 503,
      error: "Admin authentication is not configured on the server.",
    };
  }

  const idOk = timingSafeEqualString(String(id || "").trim(), expectedId);
  if (!idOk) {
    return { ok: false, status: 401, error: "Invalid credentials" };
  }

  let passOk = false;
  if (passwordHash && isScryptHash(passwordHash)) {
    passOk = await verifyPassword(password, passwordHash);
  } else if (expectedPassword && isScryptHash(expectedPassword)) {
    passOk = await verifyPassword(password, expectedPassword);
  } else {
    passOk = timingSafeEqualString(String(password || ""), expectedPassword);
  }

  if (!passOk) {
    return { ok: false, status: 401, error: "Invalid credentials" };
  }

  return { ok: true, adminId: expectedId };
}

export function createAdminToken(adminId, role = "lead-admin") {
  const secret = getTokenSecret();
  if (!secret) {
    throw new Error("COMPILER_ADMIN_TOKEN_SECRET is not configured");
  }

  const safeRole = ADMIN_ROLES.has(role) ? role : "lead-admin";
  const payload = {
    sub: adminId,
    role: safeRole,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const payloadPart = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payloadPart)
    .digest("base64url");
  return `${payloadPart}.${signature}`;
}

/**
 * @param {string|null|undefined} token
 * @returns {{ ok: true, adminId: string, role: string } | { ok: false, error: string, status: number }}
 */
export function verifyAdminToken(token) {
  const secret = getTokenSecret();
  if (!secret) {
    return {
      ok: false,
      status: 503,
      error: "Admin authentication is not configured on the server.",
    };
  }

  if (!token || typeof token !== "string" || !token.includes(".")) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  const [payloadPart, signature] = token.split(".");
  if (!payloadPart || !signature) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(payloadPart)
    .digest("base64url");

  if (!timingSafeEqualString(signature, expected)) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadPart, "base64url").toString("utf8"));
  } catch {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  if (!payload?.sub || !ADMIN_ROLES.has(payload.role)) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  if (!payload.exp || Date.now() > Number(payload.exp)) {
    return { ok: false, status: 401, error: "Session expired" };
  }

  return { ok: true, adminId: String(payload.sub), role: String(payload.role) };
}

/**
 * Extract Bearer token from a Fetch/Next Request or Authorization header value.
 */
export function extractBearerToken(requestOrHeader) {
  let header = "";
  if (typeof requestOrHeader === "string") {
    header = requestOrHeader;
  } else if (requestOrHeader?.headers?.get) {
    header = requestOrHeader.headers.get("authorization") || "";
  } else if (requestOrHeader?.headers?.authorization) {
    header = requestOrHeader.headers.authorization;
  }

  const match = String(header).match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

/**
 * Authorize admin access via Bearer token or x-admin-key (ADMIN_API_SECRET).
 */
export function authorizeAdminRequest(request) {
  const bearer = extractBearerToken(request);
  if (bearer) {
    return verifyAdminToken(bearer);
  }

  const adminKey = request.headers?.get
    ? request.headers.get("x-admin-key")
    : request.headers?.["x-admin-key"];
  const expectedKey = String(process.env.ADMIN_API_SECRET || "").trim();

  if (expectedKey && adminKey && timingSafeEqualString(adminKey, expectedKey)) {
    return { ok: true, adminId: "api-key" };
  }

  return { ok: false, status: 401, error: "Unauthorized" };
}
