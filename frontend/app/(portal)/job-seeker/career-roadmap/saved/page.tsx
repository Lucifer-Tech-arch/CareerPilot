import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Saved Roadmaps" };

export default function SavedRoadmapsPage() {
  return (
    <PlaceholderPageContent
      title="Saved Roadmaps"
      description="View and manage your saved career roadmaps."
    />
  );
}
