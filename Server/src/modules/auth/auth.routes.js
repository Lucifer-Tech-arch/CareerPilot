import express from "express";

import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { verifyCaptcha } from "../../middlewares/captcha.middleware.js";
import { csrfProtection } from "../../middlewares/csrf.middleware.js";
import { authLimiter, otpLimiter } from "../../middlewares/rateLimit.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import * as authController from "./auth.controller.js";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resendOtpSchema,
  resetPasswordSchema,
  verifyEmailSchema,
} from "./auth.validation.js";

const authRouter = express.Router();

authRouter.use(authLimiter);

authRouter.get("/csrf-token", authController.csrfToken);

authRouter.post(
  "/register",
  verifyCaptcha,
  validate(registerSchema),
  authController.register
);

authRouter.post("/login", verifyCaptcha, validate(loginSchema), authController.login);

authRouter.post("/refresh", authController.refresh);

authRouter.post("/logout", authMiddleware, csrfProtection, authController.logout);

authRouter.get("/me", authMiddleware, authController.me);

authRouter.post(
  "/verify-email",
  otpLimiter,
  validate(verifyEmailSchema),
  authController.verifyEmail
);

authRouter.post(
  "/resend-otp",
  otpLimiter,
  validate(resendOtpSchema),
  authController.resendOtp
);

authRouter.post(
  "/forgot-password",
  otpLimiter,
  verifyCaptcha,
  validate(forgotPasswordSchema),
  authController.forgotPassword
);

authRouter.post(
  "/reset-password",
  otpLimiter,
  validate(resetPasswordSchema),
  authController.resetPassword
);

export default authRouter;
