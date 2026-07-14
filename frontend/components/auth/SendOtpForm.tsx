"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthFormField } from "./AuthFormField";
import { AuthFormHeader } from "./AuthFormHeader";

type SendOtpFormProps = {
  redirectPath?: string;
};

export function SendOtpForm({
  redirectPath = "/forgot-password/verify",
}: SendOtpFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    setIsSending(true);

    window.setTimeout(() => {
      setIsSending(false);
      setSent(true);

      window.setTimeout(() => {
        router.push(
          `${redirectPath}?email=${encodeURIComponent(email.trim())}`
        );
      }, 600);
    }, 900);
  };

  return (
    <div className="space-y-7">
      <AuthFormHeader
        icon={KeyRound}
        badge="Account recovery"
        title="Reset your password"
        subtitle="Enter the email linked to your account. We'll send a one-time verification code."
      />

      <form className="space-y-5" onSubmit={handleSubmit}>
        <AuthFormField
          id="reset-email"
          label="Email address"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
          icon={Mail}
          value={email}
          onChange={setEmail}
        />

        <div className="rounded-xl border border-[#2A65F5]/15 bg-linear-to-r from-[#EFF6FF]/80 to-[#ECFDF5]/60 px-4 py-3.5">
          <p className="text-xs leading-relaxed text-gray-600">
            <span className="font-semibold text-[#2A65F5]">Secure delivery:</span>{" "}
            Your 6-digit code expires in 10 minutes. Check your inbox and spam
            folder.
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSending || sent}
          className="h-12 w-full rounded-full text-sm font-bold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] shadow-lg shadow-[#2A65F5]/20 hover:opacity-95 hover:shadow-xl disabled:opacity-70"
        >
          {sent ? "Code sent — redirecting..." : isSending ? "Sending code..." : "Send verification code"}
          {!isSending && !sent && <ArrowRight className="size-4" />}
        </Button>
      </form>

      <p className="rounded-xl bg-gray-50/80 py-3 text-center text-sm text-gray-500">
        Remember your password?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#2A65F5] hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
