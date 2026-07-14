import { Suspense } from "react";
import { Metadata } from "next";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { VerifyOtpForm } from "@/components/auth/VerifyOtpForm";

export const metadata: Metadata = {
  title: "Verify Reset Code",
  description:
    "Enter the verification code sent to your email to reset your Career Pilot password.",
};

export default function ForgotPasswordVerifyPage() {
  return (
    <AuthLayout>
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-gray-500">
            Loading verification...
          </div>
        }
      >
        <VerifyOtpForm flow="password-reset" />
      </Suspense>
    </AuthLayout>
  );
}
