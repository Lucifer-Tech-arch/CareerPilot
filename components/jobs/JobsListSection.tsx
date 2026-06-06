"use client";

import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { JobCard } from "./JobCard";
import { JobsResultsHeader } from "./JobsResultsHeader";
import type { JobListing } from "./types";

type JobsListSectionProps = {
  jobs: JobListing[];
  sortBy: string;
  onSortChange: (value: string) => void;
  onViewDetails?: (job: JobListing) => void;
  onApply?: (job: JobListing) => void;
};

export function JobsListSection({
  jobs,
  sortBy,
  onSortChange,
  onViewDetails,
  onApply,
}: JobsListSectionProps) {
  const formattedCount =
    jobs.length >= 1000
      ? `${(jobs.length / 1000).toFixed(1)}K`
      : String(jobs.length);

  return (
    <section className="w-full px-4 mt-8 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="flex items-center gap-3">
            <Briefcase className="size-5 text-[#2A65F5]" />
            <h2 className="text-xl font-bold text-gray-900">
              Recommended for You
            </h2>
            <Badge className="bg-green-100 text-green-700 border border-green-200 text-xs rounded-full px-2.5">
              {formattedCount} jobs
            </Badge>
          </div>
        </div>

        <JobsResultsHeader
          count={jobs.length}
          sortBy={sortBy}
          onSortChange={onSortChange}
        />

        {jobs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-gray-200 bg-white/60 py-16 text-center">
            <Briefcase className="mx-auto size-10 text-gray-300" />
            <p className="mt-4 text-base font-semibold text-gray-700">
              No jobs match your filters
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or clearing filters.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onViewDetails={onViewDetails}
                onApply={onApply}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
