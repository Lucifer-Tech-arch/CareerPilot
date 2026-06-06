"use client";

import { useState } from "react";
import { Award, FileText, Plus, Save, Sparkles, X } from "lucide-react";
import {
  profileBtnDanger,
  profileBtnEdit,
  profileBtnIcon,
  profileBtnPrimary,
  profileBtnSmOutline,
  profileBtnSmViolet,
} from "../profileButtons";
import { ProfileSectionCard } from "../ProfileSectionCard";
import { profileTextareaClass } from "../ProfileFormField";
import type { SkillTag } from "../types";

export function SummaryTab() {
  const [editing, setEditing] = useState(false);
  const [skills, setSkills] = useState<SkillTag[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const addSkill = () => {
    const name = skillInput.trim();
    if (!name) return;
    setSkills((prev) => [...prev, { id: crypto.randomUUID(), name }]);
    setSkillInput("");
  };

  const removeSkill = (id: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <ProfileSectionCard
      title="Professional Summary"
      subtitle="Your professional overview and key skills"
      icon={FileText}
      action={
        editing ? (
          <button
            type="button"
            onClick={() => setEditing(false)}
            className={profileBtnDanger}
          >
            <X className="size-4" />
            Cancel
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className={profileBtnEdit}
          >
            <Save className="size-4" />
            Edit
          </button>
        )
      }
    >
      <div className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-semibold text-gray-800">
              Professional Summary
            </label>
            <button
              type="button"
              className={profileBtnSmOutline}
            >
              <Sparkles className="size-3.5" />
              AI Generate
            </button>
          </div>
          <textarea
            className={profileTextareaClass}
            placeholder="Write a brief summary of your professional background and expertise..."
            disabled={!editing}
          />
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="size-4 text-[#2A65F5]" />
              <span className="text-sm font-semibold text-gray-900">Key Skills</span>
            </div>
            <button
              type="button"
              className={profileBtnSmViolet}
            >
              <Sparkles className="size-3.5" />
              AI Suggest Skills
            </button>
          </div>

          {editing && (
            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#2A65F5] focus:ring-2 focus:ring-[#2A65F5]/15"
                placeholder="Add a skill..."
              />
              <button
                type="button"
                onClick={addSkill}
                className={profileBtnIcon}
              >
                <Plus className="size-5" />
              </button>
            </div>
          )}

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-sm font-medium text-[#2A65F5]"
                >
                  {skill.name}
                  {editing && (
                    <button
                      type="button"
                      onClick={() => removeSkill(skill.id)}
                      className="cursor-pointer rounded-full p-0.5 hover:bg-[#2A65F5]/10"
                      aria-label={`Remove ${skill.name}`}
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/80 py-10 text-center">
              <Award className="mx-auto size-10 text-gray-300" />
              <p className="mt-2 text-sm font-medium text-gray-600">
                No skills added yet
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Add your key skills to showcase your expertise
              </p>
            </div>
          )}
        </div>

        {editing && (
          <div className="flex justify-end border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className={profileBtnPrimary}
            >
              <Save className="size-4" />
              Save Changes
            </button>
          </div>
        )}
      </div>
    </ProfileSectionCard>
  );
}
