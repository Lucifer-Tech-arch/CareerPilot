import bcrypt from "bcryptjs";
import { env } from "../../config/env.js";
import { AUTH_COOKIE } from "./auth.constants.js";

export async function hashPassword(password) {
  return bcrypt.hash(password, env.BCRYPT_ROUNDS);
}

export async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function getCookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "strict",
    maxAge,
  };
}

export function setAuthCookies(res, { accessToken, refreshToken, csrfToken }) {
  res.cookie(AUTH_COOKIE.ACCESS, accessToken, getCookieOptions(15 * 60 * 1000));
  res.cookie(
    AUTH_COOKIE.REFRESH,
    refreshToken,
    getCookieOptions(7 * 24 * 60 * 60 * 1000)
  );

  res.cookie(AUTH_COOKIE.CSRF, csrfToken, {
    httpOnly: false,
    secure: env.isProduction,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookies(res) {
  const base = {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "strict",
  };

  res.clearCookie(AUTH_COOKIE.ACCESS, base);
  res.clearCookie(AUTH_COOKIE.REFRESH, base);
  res.clearCookie(AUTH_COOKIE.CSRF, { ...base, httpOnly: false });
}

export function getClientMeta(req) {
  return {
    ip: req.ip || req.headers["x-forwarded-for"]?.toString().split(",")[0] || null,
    userAgent: req.headers["user-agent"] || null,
  };
}
