import { errorResponse } from "../utils/response.js";

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const message = result.error.issues.map((e) => e.message).join(", ");
    return errorResponse(res, { statusCode: 400, message });
  }

  req.body = result.data;
  next();
};
