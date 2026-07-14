import { AUTH_COOKIE } from "../modules/auth/auth.constants.js";
import { errorResponse } from "../utils/response.js";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export const csrfProtection = (req, res, next) => {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }

  const cookieToken = req.cookies?.[AUTH_COOKIE.CSRF];
  const headerToken = req.headers["x-csrf-token"];

  if (!cookieToken || !headerToken || cookieToken !== headerToken) {
    return errorResponse(res, {
      statusCode: 403,
      message: "Invalid CSRF token",
    });
  }

  next();
};
