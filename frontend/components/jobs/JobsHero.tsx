"use client";

import { Briefcase, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type JobsHeroProps = {
  jobCount: number;
};

export function JobsHero({ jobCount }: JobsHeroProps) {
  const formattedCount =
    jobCount >= 1000 ? `${(jobCount / 1000).toFixed(1)}K` : String(jobCount);

  return (
    <section className="relative w-full overflow-hidden pt-8 pb-6">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-125 h-75 bg-indigo-500/8 blur-[100px] rounded-full -z-10" />
      <div className="absolute top-10 -right-20 w-75 h-75 bg-cyan-400/10 blur-[90px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto px-4 text-center">
        <Badge className="mx-auto mb-5 bg-green-100 text-green-700 border border-green-200 px-4 py-2 text-sm rounded-full">
          <Sparkles className="size-3.5" />
          Free Job Listings
        </Badge>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
          Find Your Next Role —{" "}
          <span className="bg-linear-to-r from-[#2A65F5] to-[#19D7B5] bg-clip-text text-transparent">
            Local & Remote
          </span>
        </h1>

        <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
          Search live job listings from top boards — filtered, ranked, and ready
          to apply in one place.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm">
            <Briefcase className="size-4 text-[#2A65F5]" />
            <span>
              <strong className="font-semibold text-gray-900">
                {formattedCount}
              </strong>{" "}
              jobs available
            </span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm">
            <Sparkles className="size-4 text-[#19D7B5]" />
            <span>100% free to browse</span>
          </span>
        </div>
      </div>
    </section>
  );
}
