"use client";

import { ChevronDown } from "lucide-react";

type JobsResultsHeaderProps = {
  count: number;
  sortBy: string;
  onSortChange: (value: string) => void;
};

export function JobsResultsHeader({
  count,
  sortBy,
  onSortChange,
}: JobsResultsHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-600">
        <span className="font-semibold text-gray-900">
          {count.toLocaleString()}
        </span>{" "}
        {count === 1 ? "job" : "jobs"} found
      </p>

      <div className="relative inline-flex items-center gap-2">
        <span className="text-xs text-gray-500">Sort by:</span>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort jobs"
            className="appearance-none rounded-lg border border-gray-200 bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-gray-700 outline-none cursor-pointer hover:border-gray-300"
          >
            <option value="relevance">Relevance</option>
            <option value="date">Date posted</option>
            <option value="salary">Salary</option>
            <option value="title">Job title</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
