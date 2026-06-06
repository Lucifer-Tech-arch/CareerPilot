"use client";

import {
  Briefcase,
  FileText,
  Globe,
  GraduationCap,
  Upload,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PROFILE_TABS } from "./constants";
import { profileBtnTab } from "./profileButtons";
import type { ProfileTabId } from "./types";

const iconMap = {
  user: User,
  "file-text": FileText,
  briefcase: Briefcase,
  "graduation-cap": GraduationCap,
  globe: Globe,
  upload: Upload,
};

type ProfileTabsProps = {
  activeTab: ProfileTabId;
  onTabChange: (tab: ProfileTabId) => void;
};

export function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
  return (
    <nav className="flex w-full gap-1 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
      {PROFILE_TABS.map((tab) => {
        const Icon = iconMap[tab.icon as keyof typeof iconMap] ?? User;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              profileBtnTab,
              isActive
                ? "bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white shadow-md shadow-[#2A65F5]/20"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
