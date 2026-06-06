import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Progress Tracker" };

export default function ProgressTrackerPage() {
  return (
    <PlaceholderPageContent
      title="Progress Tracker"
      description="Track milestones and measure progress on your career roadmap."
    />
  );
}
