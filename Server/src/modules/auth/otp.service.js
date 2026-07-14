import prisma from "../../config/db.js";
import { env } from "../../config/env.js";
import { sendMail } from "../../config/mail.js";
import { generateOTP, hashOTP } from "../../utils/otp.js";
import { OTP_MAX_ATTEMPTS } from "./auth.constants.js";
import {
  resetPasswordTemplate,
  verifyEmailTemplate,
} from "./auth.template.js";

export class AuthError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

async function invalidatePreviousOtps(userId, type) {
  await prisma.oTP.updateMany({
    where: { userId, type, verified: false },
    data: { verified: true },
  });
}

export async function createAndSendOtp({ user, type }) {
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + env.OTP_EXPIRY_MINUTES * 60 * 1000);

  await invalidatePreviousOtps(user.id, type);

  await prisma.oTP.create({
    data: {
      userId: user.id,
      type,
      codeHash: hashOTP(code),
      expiresAt,
    },
  });

  const isVerify = type === "EMAIL_VERIFY";
  const subject = isVerify
    ? "Verify your CareerPilot email"
    : "Reset your CareerPilot password";
  const html = isVerify
    ? verifyEmailTemplate({ name: user.fullName, code })
    : resetPasswordTemplate({ name: user.fullName, code });

  await sendMail({
    to: user.email,
    subject,
    html,
    text: `Your CareerPilot code is ${code}. It expires in ${env.OTP_EXPIRY_MINUTES} minutes.`,
  });

  return { expiresInMinutes: env.OTP_EXPIRY_MINUTES };
}

export async function verifyOtpCode({ userId, type, code }) {
  const otp = await prisma.oTP.findFirst({
    where: {
      userId,
      type,
      verified: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!otp) {
    throw new AuthError("Invalid or expired verification code", 400);
  }

  if (otp.attempts >= OTP_MAX_ATTEMPTS) {
    throw new AuthError("Too many invalid attempts. Request a new code.", 429);
  }

  const isValid = hashOTP(code) === otp.codeHash;

  if (!isValid) {
    await prisma.oTP.update({
      where: { id: otp.id },
      data: { attempts: { increment: 1 } },
    });
    throw new AuthError("Invalid verification code", 400);
  }

  await prisma.oTP.update({
    where: { id: otp.id },
    data: { verified: true },
  });

  return true;
}
