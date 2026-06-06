"use client";

import { useState } from "react";
import { GraduationCap, Plus, Save } from "lucide-react";
import { DEGREE_OPTIONS } from "../constants";
import { profileBtnPrimary, profileBtnSecondary } from "../profileButtons";
import { ProfileSectionCard } from "../ProfileSectionCard";
import {
  ProfileFormField,
  profileInputClass,
  profileTextareaClass,
} from "../ProfileFormField";

export function EducationTab() {
  const [showForm, setShowForm] = useState(false);

  return (
    <ProfileSectionCard
      title="Education"
      subtitle="Your educational background and qualifications"
      icon={GraduationCap}
      action={
        !showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className={profileBtnPrimary}
          >
            <Plus className="size-4" />
            Add Education
          </button>
        )
      }
    >
      {showForm ? (
        <div className="rounded-2xl border border-dashed border-[#2A65F5]/25 bg-[#EFF6FF]/40 p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileFormField label="Degree" required>
              <select className={profileInputClass} defaultValue="">
                <option value="" disabled>
                  Select degree type
                </option>
                {DEGREE_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </ProfileFormField>
            <ProfileFormField label="Field of Study" required>
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g., Computer Science"
              />
            </ProfileFormField>
            <ProfileFormField label="Institution" required>
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g., University of Technology"
              />
            </ProfileFormField>
            <ProfileFormField label="Location" required>
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g., New York, NY"
              />
            </ProfileFormField>
            <ProfileFormField label="Completion Year" required>
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g., 2024"
              />
            </ProfileFormField>
            <ProfileFormField label="GPA (Optional)">
              <input type="text" className={profileInputClass} placeholder="e.g., 3.8" />
            </ProfileFormField>
            <ProfileFormField label="Description" className="sm:col-span-2">
              <textarea
                className={profileTextareaClass}
                placeholder="Describe your studies, achievements, or relevant coursework..."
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
              Add Education
            </button>
          </div>
        </div>
      ) : (
        <div className="py-12 text-center">
          <GraduationCap className="mx-auto size-14 text-gray-300" />
          <p className="mt-4 text-base font-semibold text-gray-800">
            No education added yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            Add your educational background to showcase your qualifications
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className={`mt-6 ${profileBtnPrimary}`}
          >
            <Plus className="size-4" />
            Add Your First Education
          </button>
        </div>
      )}
    </ProfileSectionCard>
  );
}
