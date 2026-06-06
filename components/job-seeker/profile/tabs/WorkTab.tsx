"use client";

import { useState } from "react";
import { Briefcase, Plus, Save, Sparkles } from "lucide-react";
import {
  profileBtnPrimary,
  profileBtnSecondary,
  profileBtnLink,
} from "../profileButtons";
import { ProfileSectionCard } from "../ProfileSectionCard";
import {
  ProfileFormField,
  profileInputClass,
  profileTextareaClass,
} from "../ProfileFormField";

export function WorkTab() {
  const [showForm, setShowForm] = useState(false);
  const [hasEntries] = useState(false);

  return (
    <ProfileSectionCard
      title="Work Experience"
      subtitle="Your professional work history"
      icon={Briefcase}
      action={
        !showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className={profileBtnPrimary}
          >
            <Plus className="size-4" />
            Add Experience
          </button>
        )
      }
    >
      {showForm ? (
        <div className="rounded-2xl border border-dashed border-[#2A65F5]/25 bg-[#EFF6FF]/40 p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileFormField label="Job Title" required>
              <input type="text" className={profileInputClass} placeholder="Job title" />
            </ProfileFormField>
            <ProfileFormField label="Company" required>
              <input type="text" className={profileInputClass} placeholder="Company name" />
            </ProfileFormField>
            <ProfileFormField label="Location">
              <input type="text" className={profileInputClass} placeholder="City, Country" />
            </ProfileFormField>
            <ProfileFormField label="Start Date">
              <input type="text" className={profileInputClass} placeholder="MM / YYYY" />
            </ProfileFormField>
            <ProfileFormField label="End Date">
              <input type="text" className={profileInputClass} placeholder="MM / YYYY" />
            </ProfileFormField>
            <div className="flex items-end pb-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="size-4 rounded border-gray-300 accent-[#2A65F5]"
                />
                I currently work here
              </label>
            </div>
            <ProfileFormField label="Description" className="sm:col-span-2">
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  className={profileBtnLink}
                >
                  <Sparkles className="size-3.5" />
                  Generate with AI
                </button>
              </div>
              <textarea
                className={profileTextareaClass}
                placeholder="Describe your responsibilities and achievements..."
              />
            </ProfileFormField>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={profileBtnSecondary}
            >
              Cancel
            </button>
            <button
              type="button"
              className={profileBtnPrimary}
            >
              <Save className="size-4" />
              Add Experience
            </button>
          </div>
        </div>
      ) : !hasEntries ? (
        <div className="py-12 text-center">
          <Briefcase className="mx-auto size-14 text-gray-300" />
          <p className="mt-4 text-base font-semibold text-gray-800">
            No work experience added yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            Add your professional experience to showcase your career journey
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className={`mt-6 ${profileBtnPrimary}`}
          >
            <Plus className="size-4" />
            Add Your First Experience
          </button>
        </div>
      ) : null}
    </ProfileSectionCard>
  );
}
