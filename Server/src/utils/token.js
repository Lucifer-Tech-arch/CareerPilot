import crypto from "crypto";

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateTokenFamilyId() {
  return crypto.randomUUID();
}

export function generateCsrfToken() {
  return crypto.randomBytes(32).toString("hex");
}
