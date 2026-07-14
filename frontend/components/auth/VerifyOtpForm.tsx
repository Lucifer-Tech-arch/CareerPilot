"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AuthFormHeader } from "./AuthFormHeader";
import { OtpInput } from "./OtpInput";
import {
  OTP_LENGTH,
  RESEND_COOLDOWN_SEC,
  type OtpFlow,
} from "./otp-types";

type VerifyOtpFormProps = {
  flow?: OtpFlow;
};

const flowConfig: Record<
  OtpFlow,
  {
    badge: string;
    title: string;
    subtitle: string;
    successTitle: string;
    successMessage: string;
    redirectTo: string;
    backHref: string;
    backLabel: string;
  }
> = {
  "email-verify": {
    badge: "Email verification",
    title: "Verify your email",
    subtitle: "We sent a 6-digit code to your inbox. Enter it below to activate your account.",
    successTitle: "Email verified!",
    successMessage: "Your account is now active. Redirecting you to sign in...",
    redirectTo: "/login",
    backHref: "/signup",
    backLabel: "Back to sign up",
  },
  "password-reset": {
    badge: "Password reset",
    title: "Enter verification code",
    subtitle: "Check your email for the 6-digit code we sent. It expires in 10 minutes.",
    successTitle: "Code verified!",
    successMessage: "You can now set a new password for your account.",
    redirectTo: "/login",
    backHref: "/forgot-password",
    backLabel: "Use a different email",
  },
};

function maskEmail(email: string) {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  const visible = local.slice(0, 2);
  return `${visible}${"•".repeat(Math.max(local.length - 2, 2))}@${domain}`;
}

export function VerifyOtpForm({ flow = "email-verify" }: VerifyOtpFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "you@example.com";

  const config = flowConfig[flow];

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(RESEND_COOLDOWN_SEC);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = window.setInterval(() => {
      setResendSeconds((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [resendSeconds]);

  const handleResend = useCallback(() => {
    if (resendSeconds > 0 || isResending) return;

    setIsResending(true);
    setError("");

    window.setTimeout(() => {
      setIsResending(false);
      setResendSeconds(RESEND_COOLDOWN_SEC);
      setOtp("");
    }, 800);
  }, [isResending, resendSeconds]);

  const handleVerify = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (otp.length < OTP_LENGTH) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setIsVerifying(true);

    window.setTimeout(() => {
      setIsVerifying(false);

      if (otp === "000000") {
        setError("Invalid or expired code. Please try again or request a new one.");
        return;
      }

      setIsVerified(true);

      window.setTimeout(() => {
        router.push(config.redirectTo);
      }, 1800);
    }, 1100);
  };

  if (isVerified) {
    return (
      <div className="space-y-7 py-4 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-linear-to-br from-[#19D7B5]/20 to-[#2A65F5]/10 ring-4 ring-[#19D7B5]/20">
          <CheckCircle2 className="size-8 text-[#19D7B5]" strokeWidth={2} />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">{config.successTitle}</h2>
          <p className="text-sm leading-relaxed text-gray-500">
            {config.successMessage}
          </p>
        </div>
        <div className="mx-auto h-1 w-24 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full animate-pulse rounded-full bg-linear-to-r from-[#2A65F5] to-[#19D7B5]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <AuthFormHeader
        icon={MailCheck}
        badge={config.badge}
        title={config.title}
        subtitle={config.subtitle}
      />

      {/* Email chip */}
      <div className="flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-gray-50/90 px-4 py-3">
        <div className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-[#2A65F5]/10 to-[#19D7B5]/10">
          <ShieldCheck className="size-4 text-[#2A65F5]" />
        </div>
        <div className="text-left">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            Code sent to
          </p>
          <p className="text-sm font-semibold text-gray-800">{maskEmail(email)}</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={handleVerify}>
        <div className="space-y-3">
          <p className="text-center text-xs font-medium text-gray-500">
            Enter your 6-digit verification code
          </p>
          <OtpInput
            value={otp}
            onChange={(value) => {
              setOtp(value);
              setError("");
            }}
            error={Boolean(error)}
            disabled={isVerifying}
          />
          {error && (
            <p className="text-center text-xs font-medium text-red-500">{error}</p>
          )}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-sm text-gray-500">
          <span>Didn&apos;t receive the code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={resendSeconds > 0 || isResending}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 font-semibold transition",
              resendSeconds > 0 || isResending
                ? "cursor-not-allowed text-gray-400"
                : "text-[#2A65F5] hover:underline"
            )}
          >
            <RefreshCw
              className={cn("size-3.5", isResending && "animate-spin")}
            />
            {isResending
              ? "Sending..."
              : resendSeconds > 0
                ? `Resend in ${resendSeconds}s`
                : "Resend code"}
          </button>
        </div>

        <Button
          type="submit"
          disabled={isVerifying || otp.length < OTP_LENGTH}
          className="h-12 w-full rounded-full text-sm font-bold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] shadow-lg shadow-[#2A65F5]/20 hover:opacity-95 hover:shadow-xl disabled:opacity-60"
        >
          {isVerifying ? "Verifying..." : "Verify & continue"}
          {!isVerifying && <ArrowRight className="size-4" />}
        </Button>
      </form>

      <p className="rounded-xl bg-gray-50/80 py-3 text-center text-sm text-gray-500">
        <Link
          href={config.backHref}
          className="font-semibold text-[#2A65F5] hover:underline"
        >
          {config.backLabel}
        </Link>
      </p>
    </div>
  );
}
