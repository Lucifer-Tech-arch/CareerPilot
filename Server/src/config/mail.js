import nodemailer from "nodemailer";
import { env } from "./env.js";

let transporter = null;

export function getMailTransporter() {
  if (transporter) return transporter;

  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT || 587,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  return transporter;
}

export async function sendMail({ to, subject, html, text }) {
  const mailer = getMailTransporter();

  if (!mailer) {
    console.warn(`[mail:dev] To: ${to} | Subject: ${subject}`);
    if (text) console.warn(`[mail:dev] Body: ${text}`);
    return { messageId: "dev-mode" };
  }

  return mailer.sendMail({
    from: env.SMTP_FROM || env.SMTP_USER,
    to,
    subject,
    html,
    text,
  });
}
