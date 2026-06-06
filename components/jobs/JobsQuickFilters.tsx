"use client";

import { cn } from "@/lib/utils";

type JobsQuickFiltersProps = {
  popularSearches: string[];
  activeTag: string | null;
  remoteOnly: boolean;
  aiSearch: boolean;
  onTagSelect: (tag: string) => void;
  onRemoteToggle: () => void;
  onAiSearchToggle: () => void;
};

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A65F5]/40",
          checked ? "bg-[#2A65F5]" : "bg-gray-300"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none block size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out",
            checked ? "translate-x-4" : "translate-x-0"
          )}
        />
      </button>
      <span className="text-xs font-medium text-gray-600">{label}</span>
    </label>
  );
}

export function JobsQuickFilters({
  popularSearches,
  activeTag,
  remoteOnly,
  aiSearch,
  onTagSelect,
  onRemoteToggle,
  onAiSearchToggle,
}: JobsQuickFiltersProps) {
  return (
    <section className="w-full px-4 mt-5">
      <div className="max-w-5xl mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[0.65rem] font-semibold tracking-wider text-gray-400 uppercase mr-1">
            Popular:
          </span>
          {popularSearches.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagSelect(tag)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium border transition cursor-pointer",
                activeTag === tag
                  ? "bg-[#2A65F5] text-white border-[#2A65F5]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#2A65F5]/40 hover:text-[#2A65F5]"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <Toggle label="AI Search" checked={aiSearch} onChange={onAiSearchToggle} />
          <Toggle
            label="Remote Only"
            checked={remoteOnly}
            onChange={onRemoteToggle}
          />
        </div>
      </div>
    </section>
  );
}
