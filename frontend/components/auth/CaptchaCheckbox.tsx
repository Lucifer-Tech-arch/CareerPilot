"use client";

import { cn } from "@/lib/utils";
import { RefreshCw, Shield } from "lucide-react";

type CaptchaCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

export function CaptchaCheckbox({
  checked,
  onChange,
  className,
}: CaptchaCheckboxProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-xl border border-gray-200 bg-linear-to-r from-gray-50 to-blue-50/30 px-4 py-3.5 shadow-sm",
        className
      )}
    >
      <label className="flex cursor-pointer items-center gap-3 select-none">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-5 cursor-pointer rounded border-2 border-gray-300 accent-[#2A65F5]"
        />
        <span className="text-sm font-medium text-gray-700">
          I&apos;m not a robot
        </span>
      </label>

      <div className="flex flex-col items-center gap-0.5 text-gray-400">
        <div className="flex size-9 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm">
          <RefreshCw className="size-4 text-gray-500" />
        </div>
        <span className="flex items-center gap-0.5 text-[0.55rem] font-semibold tracking-wide uppercase">
          <Shield className="size-2.5" />
          reCAPTCHA
        </span>
        <span className="text-[0.5rem] leading-none">Privacy · Terms</span>
      </div>
    </div>
  );
}
