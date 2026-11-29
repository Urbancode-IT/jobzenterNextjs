import crypto from "crypto";
import { promisify } from "util";

const scrypt = promisify(crypto.scrypt);

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEYLEN = 64;

/**
 * Hash a password with scrypt. Format: scrypt$N$r$p$saltHex$hashHex
 */
export async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = await scrypt(String(password), salt, KEYLEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString("hex")}$${Buffer.from(derived).toString("hex")}`;
}

/**
 * Verify plaintext against a scrypt$... hash or a legacy bcrypt-looking hash (rejected safely).
 */
export async function verifyPassword(password, stored) {
  const value = String(stored || "");
  if (!value.startsWith("scrypt$")) {
    return false;
  }

  const parts = value.split("$");
  if (parts.length !== 6) return false;

  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  const salt = Buffer.from(parts[4], "hex");
  const expected = Buffer.from(parts[5], "hex");

  if (!salt.length || !expected.length || !N || !r || !p) return false;

  const derived = await scrypt(String(password), salt, expected.length, { N, r, p });
  const left = Buffer.from(derived);
  if (left.length !== expected.length) return false;
  return crypto.timingSafeEqual(left, expected);
}

export function isScryptHash(value) {
  return String(value || "").startsWith("scrypt$");
}
