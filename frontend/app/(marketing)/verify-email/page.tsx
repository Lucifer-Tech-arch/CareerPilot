import { Suspense } from "react";
import { Metadata } from "next";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { VerifyOtpForm } from "@/components/auth/VerifyOtpForm";

export const metadata: Metadata = {
  title: "Verify Email",
  description:
    "Verify your Career Pilot account with the one-time code sent to your email.",
};

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-gray-500">
            Loading verification...
          </div>
        }
      >
        <VerifyOtpForm flow="email-verify" />
      </Suspense>
    </AuthLayout>
  );
}
