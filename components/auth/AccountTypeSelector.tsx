"use client";

import { Briefcase, UserSearch } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccountRole = "job-seeker" | "employer";

const roleOptions = [
  {
    value: "job-seeker" as const,
    label: "Job Seeker",
    description: "Find & apply to jobs",
    icon: UserSearch,
    activeBg: "bg-blue-50/80",
    activeRing: "ring-[#2A65F5]/25",
    activeBorder: "border-[#2A65F5]",
    iconBg: "bg-[#2A65F5]/10 text-[#2A65F5]",
    activeIconBg: "bg-[#2A65F5] text-white",
  },
  {
    value: "employer" as const,
    label: "Employer",
    description: "Post jobs & hire talent",
    icon: Briefcase,
    activeBg: "bg-emerald-50/80",
    activeRing: "ring-[#19D7B5]/25",
    activeBorder: "border-[#19D7B5]",
    iconBg: "bg-[#19D7B5]/10 text-[#19D7B5]",
    activeIconBg: "bg-[#19D7B5] text-white",
  },
];

type AccountTypeSelectorProps = {
  value: AccountRole;
  onChange: (value: AccountRole) => void;
};

export function AccountTypeSelector({
  value,
  onChange,
}: AccountTypeSelectorProps) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-medium text-gray-700">Account type</p>
      <div className="grid grid-cols-2 gap-3">
        {roleOptions.map((option) => {
          const isActive = value === option.value;
          const Icon = option.icon;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl border px-3 py-4 text-center transition-all duration-200",
                isActive
                  ? cn(
                      option.activeBg,
                      option.activeBorder,
                      "shadow-sm ring-2",
                      option.activeRing
                    )
                  : "border-gray-200 bg-gray-50/50 hover:border-gray-300 hover:bg-white hover:shadow-sm"
              )}
            >
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl transition-colors",
                  isActive ? option.activeIconBg : option.iconBg
                )}
              >
                <Icon className="size-5" strokeWidth={2} />
              </span>
              <span>
                <span
                  className={cn(
                    "block text-sm font-semibold",
                    isActive
                      ? option.value === "employer"
                        ? "text-emerald-700"
                        : "text-[#2A65F5]"
                      : "text-gray-700"
                  )}
                >
                  {option.label}
                </span>
                <span className="mt-0.5 block text-[0.65rem] leading-snug text-gray-500">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
