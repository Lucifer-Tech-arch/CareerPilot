"use client";

import Image from "next/image";
import {
  Briefcase,
  Clock,
  DollarSign,
  ExternalLink,
  MapPin,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { JobListing } from "./types";

const tagStyles: Record<
  NonNullable<JobListing["tag"]>,
  { label: string; className: string }
> = {
  "quick-apply": {
    label: "Quick Apply",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  remote: {
    label: "Remote",
    className: "bg-cyan-100 text-cyan-700 border-cyan-200",
  },
  featured: {
    label: "Featured",
    className: "bg-blue-100 text-[#2A65F5] border-blue-200",
  },
};

type JobCardProps = {
  job: JobListing;
  onViewDetails?: (job: JobListing) => void;
  onApply?: (job: JobListing) => void;
};

export function JobCard({ job, onViewDetails, onApply }: JobCardProps) {
  const tag = job.tag ? tagStyles[job.tag] : null;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onViewDetails?.(job)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onViewDetails?.(job);
        }
      }}
      className="group flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#2A65F5]/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A65F5]/30"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {job.companyLogo ? (
            <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-white">
              <Image
                src={job.companyLogo}
                alt={job.company}
                fill
                unoptimized
                className="object-contain p-0.5"
              />
            </div>
          ) : (
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white",
                job.companyColor
              )}
            >
              {job.companyInitials}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">
              {job.company}
            </p>
            <p className="flex items-center gap-1 text-[0.65rem] font-medium uppercase tracking-wide text-gray-400">
              <Clock className="size-3" />
              {job.postedAt}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          {tag && (
            <Badge
              className={cn(
                "gap-1 rounded-md px-2 py-0.5 text-[0.6rem] font-semibold uppercase",
                tag.className
              )}
            >
              {job.tag === "quick-apply" && <Zap className="size-2.5" />}
              {tag.label}
            </Badge>
          )}
          <Badge className="rounded-md bg-gray-100 px-2 py-0.5 text-[0.6rem] font-medium text-gray-500 border-gray-200">
            {job.source}
          </Badge>
        </div>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#2A65F5]">
        {job.title}
      </h3>

      <div className="mt-3 flex flex-col gap-1.5">
        {job.salary && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-[#19D7B5]">
            <DollarSign className="size-3.5 shrink-0" />
            {job.salary}
          </p>
        )}
        <p className="flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin className="size-3.5 shrink-0" />
          {job.location}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-gray-500">
          <Briefcase className="size-3.5 shrink-0" />
          {job.jobType}
          <span className="text-gray-300">·</span>
          {job.level}
        </p>
      </div>

      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">
        {job.description}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails?.(job);
          }}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-gray-500 transition hover:text-[#2A65F5]"
        >
          View details
          <ExternalLink className="size-3" />
        </button>

        <Button
          onClick={(e) => {
            e.stopPropagation();
            onApply?.(job);
          }}
          className="h-8 rounded-full px-4 text-xs font-semibold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] hover:opacity-90"
        >
          Apply now
        </Button>
      </div>
    </article>
  );
}
