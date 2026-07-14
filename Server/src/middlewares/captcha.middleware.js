import axios from "axios";
import { env } from "../config/env.js";
import { errorResponse } from "../utils/response.js";

export const verifyCaptcha = async (req, res, next) => {
  if (!env.captchaEnabled) {
    return next();
  }

  try {
    const token = req.body.captchaToken;

    if (!token) {
      return errorResponse(res, { statusCode: 400, message: "Captcha token required" });
    }

    const response = await axios.post(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      })
    );

    if (!response.data.success) {
      return errorResponse(res, { statusCode: 400, message: "Captcha verification failed" });
    }

    next();
  } catch (error) {
    next(error);
  }
};
