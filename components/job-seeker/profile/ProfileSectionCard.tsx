"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ProfileSectionCardProps = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function ProfileSectionCard({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className,
}: ProfileSectionCardProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-[#2A65F5]/15 bg-white shadow-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A65F5]/10 bg-linear-to-r from-[#EFF6FF] to-[#ECFDF5] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-[#2A65F5] to-[#19D7B5] text-white shadow-sm">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>
        </div>
        {action}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}
