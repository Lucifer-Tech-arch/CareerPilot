"use client";

import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

type JobsSearchBarProps = {
  keyword: string;
  location: string;
  onKeywordChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onSearch: () => void;
};

export function JobsSearchBar({
  keyword,
  location,
  onKeywordChange,
  onLocationChange,
  onSearch,
}: JobsSearchBarProps) {
  return (
    <section className="w-full px-4">
      <div className="max-w-5xl mx-auto rounded-2xl md:rounded-3xl p-4 md:p-6 bg-linear-to-r from-blue-100 via-cyan-100 to-green-100 border border-cyan-200 shadow-lg">
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 flex-1 border border-gray-200">
            <Search className="size-5 shrink-0 text-[#2A65F5]" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="Job title, keywords, or company"
              className="w-full outline-none text-sm bg-transparent"
            />
          </div>

          <div className="flex items-center gap-2 bg-white rounded-full px-4 py-3 flex-1 border border-gray-200">
            <MapPin className="size-5 shrink-0 text-[#19D7B5]" />
            <input
              type="text"
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              placeholder="City, state, or remote"
              className="w-full outline-none text-sm bg-transparent"
            />
          </div>

          <Button
            onClick={onSearch}
            className="h-11 px-6 rounded-full text-sm font-semibold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] hover:opacity-90 shadow-md"
          >
            <Search className="size-4" />
            Search Jobs
          </Button>
        </div>
      </div>
    </section>
  );
}
