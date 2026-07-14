import prisma from "../config/db.js";

export async function writeAuditLog({
  userId = null,
  action,
  ip = null,
  userAgent = null,
  metadata = null,
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        ip,
        userAgent,
        metadata: metadata || undefined,
      },
    });
  } catch (error) {
    console.error("Audit log failed:", error.message);
  }
}
