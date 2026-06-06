import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Saved Jobs" };

export default function SavedJobsPage() {
  return (
    <PlaceholderPageContent
      title="Saved Jobs"
      description="Review and apply to jobs you have bookmarked for later."
    />
  );
}
