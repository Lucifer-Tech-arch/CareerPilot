"use client";

import {
  Briefcase,
  FileText,
  LayoutDashboard,
  Share2,
  ShieldCheck,
  Upload,
  User,
} from "lucide-react";
import { MOCK_USER } from "../constants";
import { MOCK_PROFILE } from "./constants";

export function ProfileHeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0F172A] via-[#1e3a8a] to-[#134e4a] p-6 text-white shadow-xl shadow-[#2A65F5]/15 sm:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[#2A65F5]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/4 size-48 rounded-full bg-[#19D7B5]/20 blur-3xl" />

      <div className="relative flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-[#2A65F5] to-[#19D7B5] opacity-90 blur-sm" />
            <div className="relative flex size-20 items-center justify-center rounded-2xl bg-[#0F172A] text-2xl font-bold sm:size-24">
              {MOCK_USER.avatarInitials}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">{MOCK_USER.fullName}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-blue-100/90">
              Member since {MOCK_PROFILE.memberSince}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#19D7B5]/40 bg-[#19D7B5]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#19D7B5]">
              <ShieldCheck className="size-3.5" />
              Verified Candidate
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-linear-to-r from-[#2A65F5] to-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2A65F5]/30 transition hover:opacity-95"
          >
            <Upload className="size-4" />
            Update Profile
          </button>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            <LayoutDashboard className="size-4" />
            Dashboard
          </button>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-linear-to-r from-[#19D7B5] to-[#14b8a6] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
          >
            <Share2 className="size-4" />
            Share Profile
          </button>
        </div>
      </div>

      <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-blue-100">Profile Strength</span>
            <User className="size-4 text-[#19D7B5]" />
          </div>
          <p className="mt-1 text-xl font-bold">{MOCK_PROFILE.profileStrength}%</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-linear-to-r from-[#2A65F5] to-[#19D7B5]"
              style={{ width: `${MOCK_PROFILE.profileStrength}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-blue-100">Status</span>
            <Briefcase className="size-4 text-[#19D7B5]" />
          </div>
          <p className="mt-1 text-sm font-semibold">{MOCK_PROFILE.jobSearchStatus}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-blue-100">Resume</span>
            <FileText className="size-4 text-[#19D7B5]" />
          </div>
          <span className="mt-2 inline-flex rounded-full bg-[#19D7B5]/20 px-2.5 py-0.5 text-xs font-bold uppercase text-[#19D7B5]">
            {MOCK_PROFILE.resumeStatus}
          </span>
        </div>
      </div>
    </section>
  );
}
