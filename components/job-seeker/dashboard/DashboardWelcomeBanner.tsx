"use client";

import {
  Activity,
  Bookmark,
  FileText,
  Medal,
  Phone,
  Search,
  Send,
  User,
} from "lucide-react";
import { MOCK_USER } from "../constants";
import type { DashboardKpi } from "../types";

const kpis: DashboardKpi[] = [
  {
    label: "Applications",
    value: 0,
    icon: "send",
    iconBg: "bg-blue-50",
    iconColor: "text-[#2A65F5]",
  },
  {
    label: "Active",
    value: 0,
    icon: "activity",
    iconBg: "bg-cyan-50",
    iconColor: "text-[#19D7B5]",
  },
  {
    label: "Interviews",
    value: 0,
    icon: "phone",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    label: "Offers",
    value: 0,
    icon: "medal",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    label: "Matches",
    value: 106,
    subtext: "For you",
    icon: "search",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    label: "Saved",
    value: 0,
    icon: "bookmark",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
];

const iconComponents = {
  send: Send,
  activity: Activity,
  phone: Phone,
  medal: Medal,
  search: Search,
  bookmark: Bookmark,
};

export function DashboardWelcomeBanner() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0F172A] via-[#1e3a8a] to-[#0f766e] p-6 text-white shadow-xl shadow-[#2A65F5]/10 sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-[#19D7B5]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-1/3 size-56 rounded-full bg-[#2A65F5]/20 blur-3xl" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4 sm:items-center">
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-[#2A65F5] to-[#19D7B5] opacity-80 blur-sm" />
            <div className="relative flex size-16 items-center justify-center rounded-2xl bg-[#0F172A] text-lg font-bold sm:size-20 sm:text-xl">
              {MOCK_USER.avatarInitials}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#19D7B5]">
              {greeting}
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              {MOCK_USER.firstName}!
            </h2>
            <p className="mt-1 text-sm text-blue-100/90">
              Set your desired role in your profile to unlock better matches.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col items-center">
            <div className="relative flex size-20 items-center justify-center">
              <svg className="size-20 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#19D7B5"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${(MOCK_USER.profileCompletion / 100) * 213.6} 213.6`}
                />
              </svg>
              <span className="absolute text-lg font-bold">
                {MOCK_USER.profileCompletion}%
              </span>
            </div>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-blue-100">
              Profile
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#2A65F5] to-[#19D7B5] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2A65F5]/25"
            >
              <Search className="size-4" />
              Find Jobs
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
            >
              <User className="size-4" />
              Profile
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
            >
              <FileText className="size-4" />
              Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DashboardKpiCards() {
  return (
    <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-6">
      {kpis.map((kpi) => {
        const Icon = iconComponents[kpi.icon as keyof typeof iconComponents];
        return (
          <div
            key={kpi.label}
            className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <div
              className={`mb-3 flex size-10 items-center justify-center rounded-xl ${kpi.iconBg}`}
            >
              <Icon className={`size-[18px] ${kpi.iconColor}`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs font-medium text-gray-500">{kpi.label}</p>
            {kpi.subtext && (
              <p className="mt-0.5 text-[10px] font-semibold text-[#19D7B5]">
                {kpi.subtext}
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
