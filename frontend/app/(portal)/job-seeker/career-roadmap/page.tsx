import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Career Roadmap" };

export default function CareerRoadmapPage() {
  return (
    <PlaceholderPageContent
      title="Career Roadmap"
      description="Plan your career path with skill milestones and learning recommendations."
    />
  );
}
