"use client";

import { Activity, ArrowRight, ChevronRight, Send, Shield } from "lucide-react";
import type { ProfileStrengthItem, TopMatchJob } from "../types";

const topMatches: TopMatchJob[] = [
  {
    id: "1",
    rank: 1,
    title: "Full Stack Developer",
    company: "Mystery Rooms",
    location: "Toronto, Ontario",
    matchPercent: 55,
  },
  {
    id: "2",
    rank: 2,
    title: "Digital Marketing Specialist",
    company: "TechNova Solutions",
    location: "Remote",
    matchPercent: 40,
  },
  {
    id: "3",
    rank: 3,
    title: "Software Engineer",
    company: "CloudBridge Inc.",
    location: "Vancouver, BC",
    matchPercent: 38,
  },
];

const profileItems: ProfileStrengthItem[] = [
  { label: "Basic Info", completed: true, href: "/job-seeker/profile" },
  { label: "Education", completed: false, href: "/job-seeker/profile" },
  { label: "Experience", completed: false, href: "/job-seeker/profile" },
  { label: "Skills", completed: false, href: "/job-seeker/profile" },
];

export function DashboardActivitySection() {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Activity className="size-4 text-[#2A65F5]" />
        <h3 className="text-sm font-bold text-gray-900">Recent Activity</h3>
      </div>

      <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-8 text-center">
        <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-white shadow-sm">
          <Send className="size-5 text-gray-300" />
        </div>
        <p className="text-sm font-semibold text-gray-700">No applications yet</p>
        <p className="mt-1 max-w-[220px] text-xs text-gray-500">
          Start your job search journey and track progress here.
        </p>
      </div>
    </section>
  );
}

export function DashboardTopMatches() {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-900">Top Matches</h3>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2A65F5]"
        >
          See all
          <ArrowRight className="size-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {topMatches.map((job) => (
          <div
            key={job.id}
            className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-[#2A65F5]/20 hover:bg-blue-50/30"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-600">
              {job.rank}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-900">{job.title}</p>
              <p className="truncate text-xs text-gray-500">{job.company}</p>
              <p className="mt-0.5 text-xs text-gray-400">{job.location}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#19D7B5]/10 px-2 py-0.5 text-xs font-bold text-[#0d9488]">
              {job.matchPercent}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DashboardProfileStrength() {
  const completedCount = profileItems.filter((item) => item.completed).length;

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="size-4 text-[#19D7B5]" />
          <h3 className="text-sm font-bold text-gray-900">Profile Strength</h3>
        </div>
        <span className="text-xs font-semibold text-gray-500">
          {completedCount}/{profileItems.length}
        </span>
      </div>

      <div className="space-y-2">
        {profileItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className="flex w-full items-center justify-between rounded-xl border border-gray-100 px-3 py-2.5 text-left transition hover:border-[#2A65F5]/20 hover:bg-gray-50"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${
                  item.completed
                    ? "bg-[#19D7B5]/15 text-[#0d9488]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {item.completed ? "✓" : "·"}
              </span>
              <span className="text-sm font-medium text-gray-800">{item.label}</span>
            </div>
            <ChevronRight className="size-4 text-gray-300" />
          </button>
        ))}
      </div>
    </section>
  );
}
