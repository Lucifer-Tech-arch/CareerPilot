import { Metadata } from "next";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { SendOtpForm } from "@/components/auth/SendOtpForm";

export const metadata: Metadata = {
  title: "Forgot Password",
  description:
    "Reset your Career Pilot password. We'll send a verification code to your email.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <SendOtpForm />
    </AuthLayout>
  );
}
