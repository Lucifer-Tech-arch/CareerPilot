import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(5000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16).optional(),
  CLIENT_URL: z.string().url().default("http://localhost:3000"),
  BCRYPT_ROUNDS: z.coerce.number().min(10).max(14).default(12),
  OTP_EXPIRY_MINUTES: z.coerce.number().default(10),
  ACCESS_TOKEN_EXPIRES: z.string().default("15m"),
  REFRESH_TOKEN_EXPIRES: z.string().default("7d"),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().email().optional(),
  REDIS_URL: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  CAPTCHA_ENABLED: z
    .string()
    .transform((v) => v === "true")
    .default("false"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
  throw new Error("Environment validation failed");
}

export const env = {
  ...parsed.data,
  jwtRefreshSecret: parsed.data.JWT_REFRESH_SECRET || parsed.data.JWT_SECRET,
  isProduction: parsed.data.NODE_ENV === "production",
  captchaEnabled:
    parsed.data.CAPTCHA_ENABLED && Boolean(parsed.data.TURNSTILE_SECRET_KEY),
};
