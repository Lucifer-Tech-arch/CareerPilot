"use client";

import { useState } from "react";
import { Globe, Plus, Search } from "lucide-react";
import { PROFICIENCY_OPTIONS } from "../constants";
import { profileBtnPrimary } from "../profileButtons";
import { ProfileSectionCard } from "../ProfileSectionCard";
import { ProfileFormField, profileInputClass } from "../ProfileFormField";
import type { LanguageEntry } from "../types";

export function LanguagesTab() {
  const [language, setLanguage] = useState("");
  const [proficiency, setProficiency] = useState("Conversational");
  const [entries, setEntries] = useState<LanguageEntry[]>([]);

  const addLanguage = () => {
    const name = language.trim();
    if (!name) return;
    setEntries((prev) => [
      ...prev,
      { id: crypto.randomUUID(), language: name, proficiency },
    ]);
    setLanguage("");
  };

  return (
    <ProfileSectionCard
      title="Languages"
      subtitle="Languages you speak and your proficiency level"
      icon={Globe}
    >
      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_180px_auto] sm:items-end">
        <ProfileFormField label="Language">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addLanguage())}
              className={`${profileInputClass} pl-10`}
              placeholder="Search language..."
            />
          </div>
        </ProfileFormField>
        <ProfileFormField label="Proficiency">
          <select
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
            className={profileInputClass}
          >
            {PROFICIENCY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </ProfileFormField>
        <button
          type="button"
          onClick={addLanguage}
          className={`h-[42px] sm:mb-0 ${profileBtnPrimary}`}
        >
          <Plus className="size-4" />
          Add
        </button>
      </div>

      {entries.length > 0 ? (
        <ul className="space-y-2">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/80 px-4 py-3"
            >
              <span className="font-semibold text-gray-900">{entry.language}</span>
              <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#2A65F5]">
                {entry.proficiency}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-200 py-12 text-center text-sm text-gray-500">
          No languages added yet.
        </div>
      )}
    </ProfileSectionCard>
  );
}
