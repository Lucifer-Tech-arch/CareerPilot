"use client";

import { Briefcase, Save, User } from "lucide-react";
import { profileBtnEdit } from "../profileButtons";
import { MOCK_PROFILE, JOB_SEARCH_STATUS_OPTIONS } from "../constants";
import { ProfileSectionCard } from "../ProfileSectionCard";
import {
  ProfileFormField,
  profileInputClass,
  profileTextareaClass,
} from "../ProfileFormField";

export function PersonalTab() {
  return (
    <div className="space-y-6">
      <ProfileSectionCard
        title="Personal Information"
        subtitle="Your basic profile information"
        icon={User}
        action={
          <button type="button" className={profileBtnEdit}>
            <Save className="size-4" />
            Edit
          </button>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <ProfileFormField label="First Name" required>
            <input
              type="text"
              defaultValue={MOCK_PROFILE.firstName}
              className={profileInputClass}
              placeholder="First name"
            />
          </ProfileFormField>
          <ProfileFormField label="Last Name" required>
            <input
              type="text"
              defaultValue={MOCK_PROFILE.lastName}
              className={profileInputClass}
              placeholder="Last name"
            />
          </ProfileFormField>
          <ProfileFormField label="Email">
            <input
              type="email"
              defaultValue={MOCK_PROFILE.email}
              className={profileInputClass}
            />
          </ProfileFormField>
          <ProfileFormField label="Phone">
            <input
              type="tel"
              defaultValue={MOCK_PROFILE.phone}
              className={profileInputClass}
              placeholder="+1 (555) 000-0000"
            />
          </ProfileFormField>
          <ProfileFormField label="Professional Summary" className="sm:col-span-2">
            <textarea
              className={profileTextareaClass}
              placeholder="Brief overview of your background..."
              defaultValue={MOCK_PROFILE.professionalSummary}
            />
          </ProfileFormField>
          <ProfileFormField label="Current Job Title">
            <input
              type="text"
              className={profileInputClass}
              placeholder="e.g. Software Developer"
            />
          </ProfileFormField>
          <ProfileFormField label="Experience (Years)">
            <input
              type="number"
              className={profileInputClass}
              defaultValue={MOCK_PROFILE.experienceYears}
              min={0}
            />
          </ProfileFormField>
          <ProfileFormField label="Job Search Status" className="sm:col-span-2">
            <select className={profileInputClass} defaultValue={MOCK_PROFILE.jobSearchStatus}>
              {JOB_SEARCH_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </ProfileFormField>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Briefcase className="size-5 text-[#2A65F5]" />
            <h4 className="text-base font-bold text-gray-900">Job Preferences</h4>
            <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#2A65F5]">
              Used by AI Match
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileFormField label="Desired Job Role">
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g. Software Developer, Data Analyst"
              />
            </ProfileFormField>
            <ProfileFormField label="Desired Location">
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g. New York, Remote"
              />
            </ProfileFormField>
            <ProfileFormField label="Expected Salary (Min)">
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g. 50000"
              />
            </ProfileFormField>
            <ProfileFormField label="Expected Salary (Max)">
              <input
                type="text"
                className={profileInputClass}
                placeholder="e.g. 100000"
              />
            </ProfileFormField>
          </div>
        </div>
      </ProfileSectionCard>
    </div>
  );
}
