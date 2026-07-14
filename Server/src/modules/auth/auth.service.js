import { randomUUID } from "crypto";
import prisma from "../../config/db.js";
import { writeAuditLog } from "../../utils/logger.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.js";
import { generateCsrfToken, generateTokenFamilyId, hashToken } from "../../utils/token.js";
import { ROLE_MAP } from "./auth.constants.js";
import {
  clearAuthCookies,
  comparePassword,
  getClientMeta,
  hashPassword,
  setAuthCookies,
} from "./auth.utils.js";
import {
  AuthError,
  createAndSendOtp,
  verifyOtpCode,
} from "./otp.service.js";

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

async function issueTokenPair(user, familyId = generateTokenFamilyId()) {
  const payload = { id: user.id, email: user.email, role: user.role };
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken({ ...payload, familyId });
  const csrfToken = generateCsrfToken();

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      familyId,
      expiresAt,
    },
  });

  return { accessToken, refreshToken, csrfToken, familyId };
}

async function revokeTokenFamily(familyId) {
  await prisma.refreshToken.updateMany({
    where: { familyId, revoked: false },
    data: { revoked: true },
  });
}

export async function registerUser(req, body) {
  const existing = await prisma.user.findUnique({ where: { email: body.email } });
  if (existing) {
    throw new AuthError("Email already registered", 409);
  }

  const role = ROLE_MAP[body.role] || "JOB_SEEKER";
  const hashedPassword = await hashPassword(body.password);

  const user = await prisma.user.create({
    data: {
      fullName: body.fullName,
      email: body.email.toLowerCase(),
      password: hashedPassword,
      role,
    },
  });

  await createAndSendOtp({ user, type: "EMAIL_VERIFY" });

  const { ip, userAgent } = getClientMeta(req);
  await writeAuditLog({
    userId: user.id,
    action: "AUTH_REGISTER",
    ip,
    userAgent,
    metadata: { email: user.email, role: user.role },
  });

  return {
    user: sanitizeUser(user),
    message: "Account created. Please verify your email with the OTP sent.",
  };
}

export async function loginUser(req, res, body) {
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() },
  });

  if (!user || !(await comparePassword(body.password, user.password))) {
    throw new AuthError("Invalid email or password", 401);
  }

  if (user.isBlocked) {
    throw new AuthError("Your account has been blocked", 403);
  }

  if (!user.isVerified) {
    throw new AuthError("Please verify your email before signing in", 403);
  }

  const tokens = await issueTokenPair(user);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      lastLogin: new Date(),
      lastLoginIP: getClientMeta(req).ip,
    },
  });

  setAuthCookies(res, tokens);

  const { ip, userAgent } = getClientMeta(req);
  await writeAuditLog({
    userId: user.id,
    action: "AUTH_LOGIN",
    ip,
    userAgent,
  });

  return { user: sanitizeUser(user) };
}

export async function refreshSession(req, res) {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw new AuthError("Refresh token missing", 401);
  }

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new AuthError("Invalid refresh token", 401);
  }

  const stored = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashToken(refreshToken) },
    include: { user: true },
  });

  if (!stored || stored.revoked || stored.expiresAt < new Date()) {
    if (stored?.familyId) {
      await revokeTokenFamily(stored.familyId);
      await writeAuditLog({
        userId: stored.userId,
        action: "AUTH_REFRESH_REPLAY_DETECTED",
        ip: getClientMeta(req).ip,
        userAgent: getClientMeta(req).userAgent,
      });
    }
    throw new AuthError("Refresh token revoked or expired", 401);
  }

  if (stored.user.isBlocked) {
    throw new AuthError("Account blocked", 403);
  }

  await prisma.refreshToken.update({
    where: { id: stored.id },
    data: { revoked: true },
  });

  const newTokens = await issueTokenPair(stored.user, stored.familyId);

  await prisma.refreshToken.update({
    where: { tokenHash: hashToken(newTokens.refreshToken) },
    data: { replacedByTokenId: stored.id },
  });

  setAuthCookies(res, newTokens);

  await writeAuditLog({
    userId: stored.userId,
    action: "AUTH_TOKEN_REFRESH",
    ip: getClientMeta(req).ip,
    userAgent: getClientMeta(req).userAgent,
  });

  return { user: sanitizeUser(stored.user) };
}

export async function logoutUser(req, res) {
  const refreshToken = req.cookies?.refreshToken;
  const userId = req.user?.id || null;

  if (refreshToken) {
    const stored = await prisma.refreshToken.findUnique({
      where: { tokenHash: hashToken(refreshToken) },
    });

    if (stored) {
      await revokeTokenFamily(stored.familyId);
    }
  }

  clearAuthCookies(res);

  await writeAuditLog({
    userId,
    action: "AUTH_LOGOUT",
    ip: getClientMeta(req).ip,
    userAgent: getClientMeta(req).userAgent,
  });

  return { message: "Logged out successfully" };
}

export async function verifyEmail(req, body) {
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() },
  });

  if (!user) {
    throw new AuthError("User not found", 404);
  }

  if (user.isVerified) {
    return { message: "Email already verified" };
  }

  await verifyOtpCode({
    userId: user.id,
    type: "EMAIL_VERIFY",
    code: body.code,
  });

  await prisma.user.update({
    where: { id: user.id },
    data: { isVerified: true },
  });

  await writeAuditLog({
    userId: user.id,
    action: "AUTH_EMAIL_VERIFIED",
    ip: getClientMeta(req).ip,
    userAgent: getClientMeta(req).userAgent,
  });

  return { message: "Email verified successfully" };
}

export async function resendOtp(req, body) {
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() },
  });

  if (!user) {
    return { message: "If the email exists, a new code has been sent." };
  }

  if (body.type === "EMAIL_VERIFY" && user.isVerified) {
    throw new AuthError("Email is already verified", 400);
  }

  await createAndSendOtp({ user, type: body.type });

  await writeAuditLog({
    userId: user.id,
    action: "AUTH_OTP_RESENT",
    ip: getClientMeta(req).ip,
    userAgent: getClientMeta(req).userAgent,
    metadata: { type: body.type },
  });

  return { message: "If the email exists, a new code has been sent." };
}

export async function forgotPassword(req, body) {
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() },
  });

  if (user) {
    await createAndSendOtp({ user, type: "PASSWORD_RESET" });
    await writeAuditLog({
      userId: user.id,
      action: "AUTH_PASSWORD_RESET_REQUESTED",
      ip: getClientMeta(req).ip,
      userAgent: getClientMeta(req).userAgent,
    });
  }

  return { message: "If the email exists, a reset code has been sent." };
}

export async function resetPassword(req, body) {
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() },
  });

  if (!user) {
    throw new AuthError("Invalid reset request", 400);
  }

  await verifyOtpCode({
    userId: user.id,
    type: "PASSWORD_RESET",
    code: body.code,
  });

  const hashedPassword = await hashPassword(body.newPassword);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      passwordChangedAt: new Date(),
    },
  });

  await prisma.refreshToken.updateMany({
    where: { userId: user.id, revoked: false },
    data: { revoked: true },
  });

  await writeAuditLog({
    userId: user.id,
    action: "AUTH_PASSWORD_RESET",
    ip: getClientMeta(req).ip,
    userAgent: getClientMeta(req).userAgent,
  });

  return { message: "Password reset successfully. Please sign in." };
}

export async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AuthError("User not found", 404);
  }
  return sanitizeUser(user);
}
