"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import {
  Briefcase,
  Building2,
  ExternalLink,
  MapPin,
  Share2,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { normalizeJobDescription } from "@/lib/mapJob";
import type { JobListing } from "./types";

type JobDetailsModalProps = {
  job: JobListing | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function JobDetailsModal({
  job,
  open,
  onOpenChange,
}: JobDetailsModalProps) {
  if (!job) return null;

  const handleShare = async () => {
    const shareText = `${job.title} at ${job.company}`;
    const shareUrl = job.applyLink;

    if (navigator.share) {
      try {
        await navigator.share({
          title: job.title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed — fall through to clipboard.
      }
    }

    await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <Dialog.Title className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gray-400">
              Job Details
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="cursor-pointer rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <div className="flex items-start gap-4">
              {job.companyLogo ? (
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-white">
                  <Image
                    src={job.companyLogo}
                    alt={job.company}
                    fill
                    unoptimized
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <div
                  className={cn(
                    "flex size-14 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white",
                    job.companyColor
                  )}
                >
                  {job.companyInitials}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold leading-snug text-gray-900 md:text-2xl">
                  {job.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="size-4 text-gray-400" />
                    {job.company}
                  </span>
                  <Badge className="rounded-md bg-gray-100 text-gray-600 border-gray-200">
                    <MapPin className="size-3" />
                    {job.location}
                  </Badge>
                  {job.country && (
                    <Badge className="rounded-md bg-blue-50 text-[#2A65F5] border-blue-100 uppercase">
                      {job.country}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {!job.applyLink.includes("careerpilot") && (
              <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <ExternalLink className="mt-0.5 size-4 shrink-0" />
                <p>
                  You will be redirected to{" "}
                  <strong>{job.source}</strong> to complete your application.
                </p>
              </div>
            )}

            {/* Job meta cards */}
            <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50/60 p-5">
              <h3 className="text-sm font-bold text-gray-900">Job details</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#2A65F5]">
                    <Briefcase className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-gray-500">Job type</p>
                    <Badge className="mt-1 rounded-md bg-white text-gray-700 border-gray-200">
                      {job.jobType}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                    <TrendingUp className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Experience level
                    </p>
                    <Badge className="mt-1 rounded-md bg-white text-gray-700 border-gray-200">
                      {job.level}
                    </Badge>
                  </div>
                </div>
              </div>

              {job.salary && (
                <p className="mt-4 text-sm font-semibold text-[#19D7B5]">
                  {job.salary}
                </p>
              )}

              {job.benefits && job.benefits.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.benefits.map((benefit) => (
                    <Badge
                      key={benefit}
                      className="rounded-full bg-green-50 text-green-700 border-green-100"
                    >
                      {benefit}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-base font-bold text-gray-900">
                Full job description
              </h3>
              <div className="prose prose-sm prose-gray mt-4 max-w-none text-gray-700 prose-headings:font-bold prose-headings:text-gray-900 prose-p:leading-relaxed prose-li:my-1 prose-strong:text-gray-900">
                <ReactMarkdown>
                  {normalizeJobDescription(job.fullDescription)}
                </ReactMarkdown>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50/80 px-6 py-4 sm:flex-row">
            <Button
              render={<a href={job.applyLink} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              className="h-11 flex-1 rounded-full text-sm font-bold text-white bg-linear-to-r from-[#2A65F5] to-[#19D7B5] hover:opacity-90 shadow-md"
            >
              Apply Now
              <ExternalLink className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleShare}
              className="h-11 flex-1 rounded-full border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 sm:max-w-[180px]"
            >
              <Share2 className="size-4" />
              Share Job
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
