"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { searchJobs } from "@/lib/api";
import { mapApiJobsToListings } from "@/lib/mapJob";
import { JobsHero } from "./JobsHero";
import { JobsSearchBar } from "./JobsSearchBar";
import { JobsQuickFilters } from "./JobsQuickFilters";
import { JobsFilterBar } from "./JobsFilterBar";
import { JobsListSection } from "./JobsListSection";
import { JobDetailsModal } from "./JobDetailsModal";
import {
  countryApiMap,
  popularSearches,
  postedWithinApiMap,
} from "./constants";
import { defaultJobFilters, type JobFilters, type JobListing } from "./types";

function filterJobs(jobs: JobListing[], filters: JobFilters): JobListing[] {
  return jobs.filter((job) => {
    if (filters.remoteOnly && !job.isRemote) return false;

    if (filters.location) {
      const loc = filters.location.toLowerCase();
      if (
        !job.location.toLowerCase().includes(loc) &&
        !(loc.includes("remote") && job.isRemote)
      ) {
        return false;
      }
    }

    if (filters.jobType !== "all") {
      const typeMap: Record<string, string> = {
        "full-time": "Full-time",
        "part-time": "Part-time",
        contract: "Contract",
        internship: "Internship",
      };
      const expected = typeMap[filters.jobType];
      if (
        expected &&
        !job.jobType.toLowerCase().includes(expected.toLowerCase())
      ) {
        return false;
      }
    }

    if (filters.level !== "all") {
      const levelMap: Record<string, string> = {
        entry: "Entry-level",
        mid: "Mid-level",
        senior: "Senior",
      };
      if (job.level !== levelMap[filters.level]) return false;
    }

    if (filters.source !== "all") {
      const sourceMatch =
        filters.source === "career-pilot"
          ? job.source.toLowerCase().includes("career")
          : job.source.toLowerCase().includes(filters.source);
      if (!sourceMatch) return false;
    }

    if (filters.salary !== "all" && !job.salary) return false;

    return true;
  });
}

function sortJobs(jobs: JobListing[], sortBy: string): JobListing[] {
  const sorted = [...jobs];
  if (sortBy === "title") {
    return sorted.sort((a, b) => a.title.localeCompare(b.title));
  }
  if (sortBy === "salary") {
    return sorted.sort((a, b) => (b.salary ? 1 : 0) - (a.salary ? 1 : 0));
  }
  return sorted;
}

export function JobsPageContent() {
  const [filters, setFilters] = useState<JobFilters>(defaultJobFilters);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("relevance");
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchJobs = useCallback(async (searchFilters: JobFilters) => {
    setLoading(true);
    setError(null);

    try {
      const keyword = searchFilters.keyword.trim();
      const country = countryApiMap[searchFilters.country];

      const response = await searchJobs({
        ...(keyword && { query: keyword }),
        ...(country && { country }),
        date_posted:
          postedWithinApiMap[searchFilters.postedWithin] ?? "all",
      });

      const mapped = mapApiJobsToListings(response.data ?? []);
      setJobs(mapped);
      setTotalCount(response.count ?? mapped.length);
    } catch (err) {
      setJobs([]);
      setTotalCount(0);
      setError(
        err instanceof Error ? err.message : "Failed to load jobs. Try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs(defaultJobFilters);
  }, [fetchJobs]);

  const filteredJobs = useMemo(
    () => sortJobs(filterJobs(jobs, filters), sortBy),
    [jobs, filters, sortBy]
  );

  const updateFilter = <K extends keyof JobFilters>(
    key: K,
    value: JobFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    fetchJobs(filters);
  };

  const handleTagSelect = (tag: string) => {
    const next = activeTag === tag ? null : tag;
    setActiveTag(next);

    if (next) {
      if (next.toLowerCase() === "remote") {
        setFilters((prev) => ({ ...prev, remoteOnly: true, keyword: "" }));
      } else {
        const nextFilters = { ...filters, keyword: next, remoteOnly: false };
        setFilters(nextFilters);
        fetchJobs(nextFilters);
      }
    } else {
      setFilters((prev) => ({ ...prev, keyword: "", remoteOnly: false }));
    }
  };

  const handleClearAll = () => {
    setFilters(defaultJobFilters);
    setActiveTag(null);
    fetchJobs(defaultJobFilters);
  };

  const openJobDetails = (job: JobListing) => {
    setSelectedJob(job);
    setModalOpen(true);
  };

  const handleApply = (job: JobListing) => {
    window.open(job.applyLink, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen">
      <JobsHero jobCount={loading ? totalCount : filteredJobs.length} />

      <JobsSearchBar
        keyword={filters.keyword}
        location={filters.location}
        onKeywordChange={(v) => updateFilter("keyword", v)}
        onLocationChange={(v) => updateFilter("location", v)}
        onSearch={handleSearch}
      />

      <JobsQuickFilters
        popularSearches={popularSearches}
        activeTag={activeTag}
        remoteOnly={filters.remoteOnly}
        aiSearch={filters.aiSearch}
        onTagSelect={handleTagSelect}
        onRemoteToggle={() => updateFilter("remoteOnly", !filters.remoteOnly)}
        onAiSearchToggle={() => updateFilter("aiSearch", !filters.aiSearch)}
      />

      <JobsFilterBar
        filters={filters}
        onFilterChange={updateFilter}
        onClearAll={handleClearAll}
      />

      {loading && (
        <div className="mx-auto mt-10 flex max-w-7xl items-center justify-center gap-2 px-4 text-sm text-gray-500">
          <Loader2 className="size-4 animate-spin text-[#2A65F5]" />
          Searching live job listings…
        </div>
      )}

      {error && !loading && (
        <div className="mx-auto mt-8 flex max-w-xl items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <div>
            <p className="font-semibold">Unable to load jobs</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {!loading && (
        <JobsListSection
          jobs={filteredJobs}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onViewDetails={openJobDetails}
          onApply={handleApply}
        />
      )}

      <JobDetailsModal
        job={selectedJob}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </main>
  );
}
