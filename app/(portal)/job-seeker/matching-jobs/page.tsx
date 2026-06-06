import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Matching Jobs" };

export default function MatchingJobsPage() {
  return (
    <PlaceholderPageContent
      title="Matching Jobs"
      description="Discover jobs that best match your profile and career goals."
    />
  );
}
