"use client";

import { Eye, FileText, Palette, Plus, Upload } from "lucide-react";
import { profileBtnCard, profileBtnPrimary } from "../profileButtons";

export function ResumeTab() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Resume Management</h2>
          <p className="mt-1 text-sm text-gray-500">
            Upload your resume or let AI build one for you
          </p>
        </div>
        <button
          type="button"
          className={profileBtnPrimary}
        >
          <Upload className="size-4" />
          Upload Resume
        </button>
      </div>

      <div className="rounded-2xl border border-dashed border-[#2A65F5]/25 bg-linear-to-br from-[#EFF6FF]/80 to-[#ECFDF5]/50 py-16 text-center">
        <FileText className="mx-auto size-14 text-[#2A65F5]/40" />
        <p className="mt-4 text-base font-semibold text-gray-800">No resumes yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Create your first professional resume to get started with job applications
        </p>
        <button
          type="button"
          className={`mt-6 ${profileBtnPrimary}`}
        >
          <Plus className="size-4" />
          Create Your First Resume
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          className={profileBtnCard}
        >
          <Eye className="mx-auto size-10 text-[#2A65F5]" />
          <p className="mt-3 font-bold text-gray-900">Resume Checker</p>
          <p className="mt-1 text-sm text-gray-500">Analyze and improve your resume</p>
        </button>
        <button
          type="button"
          className={profileBtnCard}
        >
          <Palette className="mx-auto size-10 text-[#19D7B5]" />
          <p className="mt-3 font-bold text-gray-900">Templates</p>
          <p className="mt-1 text-sm text-gray-500">Browse all available templates</p>
        </button>
      </div>
    </div>
  );
}
