import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <PlaceholderPageContent
      title="Career Journal"
      description="Reflect on your progress and document learnings along the way."
    />
  );
}
