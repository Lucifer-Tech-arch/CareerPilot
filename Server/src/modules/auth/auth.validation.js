import { z } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/[0-9]/, "Password must contain a number");

export const registerSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  password: passwordSchema,
  role: z.enum(["job-seeker", "employer", "admin"]).default("job-seeker"),
  captchaToken: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  captchaToken: z.string().optional(),
});

export const verifyEmailSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6).regex(/^\d+$/),
});

export const resendOtpSchema = z.object({
  email: z.string().email(),
  type: z.enum(["EMAIL_VERIFY", "PASSWORD_RESET"]).default("EMAIL_VERIFY"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
  captchaToken: z.string().optional(),
});

export const resetPasswordSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6).regex(/^\d+$/),
  newPassword: passwordSchema,
});
