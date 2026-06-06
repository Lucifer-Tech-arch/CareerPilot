import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "New Roadmap" };

export default function NewRoadmapPage() {
  return (
    <PlaceholderPageContent
      title="New Roadmap"
      description="Create a personalized career roadmap tailored to your goals."
    />
  );
}
