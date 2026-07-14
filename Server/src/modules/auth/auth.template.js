export function verifyEmailTemplate({ name, code }) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px">
      <h2 style="color:#2A65F5">Verify your CareerPilot email</h2>
      <p>Hi ${name},</p>
      <p>Use this one-time code to verify your account. It expires in 10 minutes.</p>
      <div style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#0F172A;margin:24px 0">${code}</div>
      <p style="color:#64748b;font-size:13px">If you did not create an account, you can ignore this email.</p>
    </div>
  `;
}

export function resetPasswordTemplate({ name, code }) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px">
      <h2 style="color:#2A65F5">Reset your password</h2>
      <p>Hi ${name},</p>
      <p>Use this code to reset your CareerPilot password. It expires in 10 minutes.</p>
      <div style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#0F172A;margin:24px 0">${code}</div>
      <p style="color:#64748b;font-size:13px">If you did not request a reset, secure your account immediately.</p>
    </div>
  `;
}
