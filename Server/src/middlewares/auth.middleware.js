import { verifyAccessToken } from "../utils/jwt.js";
import { AUTH_COOKIE } from "../modules/auth/auth.constants.js";
import prisma from "../config/db.js";
import { errorResponse } from "../utils/response.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const bearer = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null;
    const token = req.cookies?.[AUTH_COOKIE.ACCESS] || bearer;

    if (!token) {
      return errorResponse(res, { statusCode: 401, message: "Unauthorized" });
    }

    const decoded = verifyAccessToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        role: true,
        isVerified: true,
        isBlocked: true,
        passwordChangedAt: true,
      },
    });

    if (!user || user.isBlocked) {
      return errorResponse(res, { statusCode: 401, message: "Unauthorized" });
    }

    if (
      user.passwordChangedAt &&
      decoded.iat * 1000 < new Date(user.passwordChangedAt).getTime()
    ) {
      return errorResponse(res, {
        statusCode: 401,
        message: "Session expired. Please sign in again.",
      });
    }

    req.user = user;
    next();
  } catch {
    return errorResponse(res, { statusCode: 401, message: "Unauthorized" });
  }
};
