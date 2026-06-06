"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AccountTypeSelector,
  type AccountRole,
} from "./AccountTypeSelector";
import { AuthFormField } from "./AuthFormField";
import { AuthFormHeader } from "./AuthFormHeader";
import { CaptchaCheckbox } from "./CaptchaCheckbox";
import { AuthDivider, SocialAuthButtons } from "./SocialAuthButtons";

function PasswordField({
  id,
  label,
  placeholder,
  autoComplete,
  hint,
  showPassword,
  onToggle,
}: {
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  hint?: string;
  showPassword: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 pl-11 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#2A65F5] focus:bg-white focus:ring-2 focus:ring-[#2A65F5]/15"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-gray-400 hover:text-gray-600"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>
      </div>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

export function SignupForm() {
  const searchParams = useSearchParams();
  const [role, setRole] = useState<AccountRole>("job-seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "employer" || roleParam === "job-seeker") {
      setRole(roleParam);
    }
  }, [searchParams]);

  return (
    <div className="space-y-7">
      <AuthFormHeader
        icon={UserPlus}
        badge="Free to join"
        title="Create your account"
        subtitle="Join thousands of professionals using AI to hire and get hired."
      />

      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <AccountTypeSelector value={role} onChange={setRole} />

        <AuthFormField
          id="signup-name"
          label="Full name"
          placeholder="John Doe"
          autoComplete="name"
          icon={User}
        />

        <AuthFormField
          id="signup-email"
          label="Email address"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
          icon={Mail}
        />

        <PasswordField
          id="signup-password"
          label="Password"
          placeholder="Create a strong password"
          autoComplete="new-password"
          hint="At least 8 characters with letters and numbers."
          showPassword={showPassword}
          onToggle={() => setShowPassword((v) => !v)}
        />

        <PasswordField
          id="signup-confirm-password"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          showPassword={showConfirmPassword}
          onToggle={() => setShowConfirmPassword((v) => !v)}
        />

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 text-sm leading-relaxed text-gray-600">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-gray-300 accent-[#2A65F5]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="font-semibold text-[#2A65F5] hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[#2A65F5] hover:underline"
            >
              Privacy Policy
            </Link>
          </span>
        </label>

        <CaptchaCheckbox
          checked={captchaChecked}
          onChange={setCaptchaChecked}
        />

        <Button
          type="submit"
          className="h-12 w-full rounded-full text-sm font-bold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] shadow-lg shadow-[#2A65F5]/20 hover:opacity-95 hover:shadow-xl"
        >
          Create Account
          <ArrowRight className="size-4" />
        </Button>
      </form>

      <div className="space-y-5">
        <AuthDivider />
        <SocialAuthButtons />
      </div>

      <p className="rounded-xl bg-gray-50/80 py-3 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#2A65F5] hover:underline"
        >
          Sign in here
        </Link>
      </p>
    </div>
  );
}
