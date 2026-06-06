import { Suspense } from "react";
import { Metadata } from "next";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description:
    "Create your free Career Pilot account — for job seekers and employers. AI-powered hiring and career platform.",
};

export default function SignupPage() {
  return (
    <AuthLayout maxWidth="lg">
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-gray-500">
            Loading...
          </div>
        }
      >
        <SignupForm />
      </Suspense>
    </AuthLayout>
  );
}
