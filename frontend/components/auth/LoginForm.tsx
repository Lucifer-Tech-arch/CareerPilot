"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthFormField } from "./AuthFormField";
import { AuthFormHeader } from "./AuthFormHeader";
import { CaptchaCheckbox } from "./CaptchaCheckbox";
import { AuthDivider, SocialAuthButtons } from "./SocialAuthButtons";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);

  return (
    <div className="space-y-7">
      <AuthFormHeader
        icon={LogIn}
        badge="Welcome back"
        title="Sign in to Career Pilot"
        subtitle="Access your dashboard, job applications, and AI career tools."
      />

      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <AuthFormField
          id="login-email"
          label="Email address"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
          icon={Mail}
        />

        <div className="space-y-2">
          <label
            htmlFor="login-password"
            className="text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 pl-11 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#2A65F5] focus:bg-white focus:ring-2 focus:ring-[#2A65F5]/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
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
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-gray-50/80 px-4 py-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-gray-600">
            <input
              type="checkbox"
              className="size-4 cursor-pointer rounded border-gray-300 accent-[#2A65F5]"
            />
            Remember me
          </label>
          <Link
            href="/forgot-password"
            className="font-semibold text-[#2A65F5] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <CaptchaCheckbox
          checked={captchaChecked}
          onChange={setCaptchaChecked}
        />

        <Button
          type="submit"
          className="h-12 w-full rounded-full text-sm font-bold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] shadow-lg shadow-[#2A65F5]/20 hover:opacity-95 hover:shadow-xl"
        >
          Sign In
          <ArrowRight className="size-4" />
        </Button>
      </form>

      <div className="space-y-5">
        <AuthDivider />
        <SocialAuthButtons />
      </div>

      <p className="rounded-xl bg-gray-50/80 py-3 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#2A65F5] hover:underline"
        >
          Create one free
        </Link>
      </p>
    </div>
  );
}
