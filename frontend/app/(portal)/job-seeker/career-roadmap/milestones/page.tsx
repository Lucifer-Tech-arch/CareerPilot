import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Milestones" };

export default function MilestonesPage() {
  return (
    <PlaceholderPageContent
      title="Milestones"
      description="Set and celebrate key milestones on your career journey."
    />
  );
}
