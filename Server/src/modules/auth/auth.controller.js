import { env } from "../../config/env.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/response.js";
import { generateCsrfToken } from "../../utils/token.js";
import * as authService from "./auth.service.js";
import { AUTH_COOKIE } from "./auth.constants.js";
import { AuthError } from "./otp.service.js";

const handle = (fn) =>
  asyncHandler(async (req, res) => {
    try {
      const data = await fn(req, res);
      return successResponse(res, { message: data.message, data });
    } catch (error) {
      if (error instanceof AuthError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message,
        });
      }
      throw error;
    }
  });

export const register = handle((req) => authService.registerUser(req, req.body));

export const login = handle((req, res) => authService.loginUser(req, res, req.body));

export const refresh = handle((req, res) => authService.refreshSession(req, res));

export const logout = handle((req, res) => authService.logoutUser(req, res));

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  return successResponse(res, { data: { user } });
});

export const verifyEmail = handle((req) => authService.verifyEmail(req, req.body));

export const resendOtp = handle((req) => authService.resendOtp(req, req.body));

export const forgotPassword = handle((req) => authService.forgotPassword(req, req.body));

export const resetPassword = handle((req) => authService.resetPassword(req, req.body));

export const csrfToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.[AUTH_COOKIE.CSRF] || generateCsrfToken();

  res.cookie(AUTH_COOKIE.CSRF, token, {
    httpOnly: false,
    secure: env.isProduction,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return successResponse(res, { data: { csrfToken: token } });
});
