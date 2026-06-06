"use client";

import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JobFilters } from "./types";

type FilterOption = { value: string; label: string };

type FilterSelectProps = {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  highlighted?: boolean;
};

function FilterSelect({
  label,
  value,
  options,
  onChange,
  highlighted,
}: FilterSelectProps) {
  return (
    <div className="relative min-w-[7.5rem]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={cn(
          "w-full appearance-none rounded-lg border bg-white py-2 pl-3 pr-8 text-xs font-medium text-gray-700 outline-none transition cursor-pointer",
          highlighted
            ? "border-[#19D7B5] text-[#19D7B5] ring-1 ring-[#19D7B5]/30"
            : "border-gray-200 hover:border-gray-300"
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-gray-400" />
    </div>
  );
}

type JobsFilterBarProps = {
  filters: JobFilters;
  onFilterChange: <K extends keyof JobFilters>(
    key: K,
    value: JobFilters[K]
  ) => void;
  onClearAll: () => void;
};

const salaryOptions: FilterOption[] = [
  { value: "all", label: "All Salaries" },
  { value: "40k", label: "$40k+" },
  { value: "60k", label: "$60k+" },
  { value: "80k", label: "$80k+" },
  { value: "100k", label: "$100k+" },
];

const countryOptions: FilterOption[] = [
  { value: "all", label: "All Locations" },
  { value: "ca", label: "Canada" },
  { value: "us", label: "United States" },
  { value: "remote", label: "Remote" },
];

const jobTypeOptions: FilterOption[] = [
  { value: "all", label: "All Jobs" },
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

const levelOptions: FilterOption[] = [
  { value: "all", label: "All Levels" },
  { value: "entry", label: "Entry-level" },
  { value: "mid", label: "Mid-level" },
  { value: "senior", label: "Senior" },
];

const postedOptions: FilterOption[] = [
  { value: "all", label: "Any Time" },
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
];

const sourceOptions: FilterOption[] = [
  { value: "all", label: "All Sources" },
  { value: "career-pilot", label: "Career Pilot" },
  { value: "employers", label: "Direct Employers" },
];

export function JobsFilterBar({
  filters,
  onFilterChange,
  onClearAll,
}: JobsFilterBarProps) {
  return (
    <section className="w-full px-4 mt-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <FilterSelect
            label="Salary"
            value={filters.salary}
            options={salaryOptions}
            onChange={(v) => onFilterChange("salary", v)}
          />
          <FilterSelect
            label="Location"
            value={filters.country}
            options={countryOptions}
            onChange={(v) => onFilterChange("country", v)}
            highlighted={filters.country !== "all"}
          />
          <FilterSelect
            label="Job type"
            value={filters.jobType}
            options={jobTypeOptions}
            onChange={(v) => onFilterChange("jobType", v)}
          />
          <FilterSelect
            label="Level"
            value={filters.level}
            options={levelOptions}
            onChange={(v) => onFilterChange("level", v)}
          />
          <FilterSelect
            label="Posted"
            value={filters.postedWithin}
            options={postedOptions}
            onChange={(v) => onFilterChange("postedWithin", v)}
          />
          <FilterSelect
            label="Source"
            value={filters.source}
            options={sourceOptions}
            onChange={(v) => onFilterChange("source", v)}
          />

          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-red-500 hover:bg-red-50 transition cursor-pointer"
          >
            <X className="size-3.5" />
            Clear all
          </button>
        </div>
      </div>
    </section>
  );
}
