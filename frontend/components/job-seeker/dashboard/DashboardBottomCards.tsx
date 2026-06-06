"use client";

import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  FileText,
  Search,
  Settings,
  Sparkles,
  User,
} from "lucide-react";

const quickActions = [
  { label: "Find Jobs", icon: Search },
  { label: "Resume", icon: FileText },
  { label: "Applications", icon: Briefcase },
  { label: "Saved Jobs", icon: Bookmark },
  { label: "AI Tools", icon: Sparkles },
  { label: "Settings", icon: Settings },
];

const profileStats = [
  { label: "Education", value: "0", color: "text-[#2A65F5]", bg: "bg-blue-50" },
  { label: "Experience", value: "0", color: "text-violet-600", bg: "bg-violet-50" },
  { label: "Skills", value: "0", color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Resume", value: "Missing", color: "text-rose-500", bg: "bg-rose-50" },
];

export function DashboardAiSuiteCard() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#2A65F5] via-[#3b5bdb] to-[#6366F1] p-5 text-white shadow-lg shadow-[#2A65F5]/20">
      <Sparkles className="pointer-events-none absolute -right-2 -top-2 size-24 text-white/10" />
      <div className="relative">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide">
          <Sparkles className="size-3.5" />
          AI Career Suite
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-blue-50">
          Resume analyzer, interview prep, career path insights, and salary
          recommendations — all powered by AI.
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm"
        >
          Explore Tools
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

export function DashboardProfileStatsCard() {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">Profile Overview</h3>
        <button
          type="button"
          className="text-xs font-semibold text-[#2A65F5]"
        >
          Edit Profile
        </button>
      </div>

      <div className="space-y-3">
        {profileStats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between rounded-xl border border-gray-100 px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex size-8 items-center justify-center rounded-lg ${stat.bg}`}
              >
                <User className={`size-4 ${stat.color}`} />
              </span>
              <span className="text-sm font-medium text-gray-700">{stat.label}</span>
            </div>
            <span className={`text-sm font-bold ${stat.color}`}>{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DashboardQuickActions() {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-bold text-gray-900">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {quickActions.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-gray-50/50 px-3 py-4 text-center transition hover:border-[#2A65F5]/20 hover:bg-blue-50/40"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-white shadow-sm">
              <Icon className="size-[18px] text-[#2A65F5]" />
            </span>
            <span className="text-xs font-semibold text-gray-700">{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
