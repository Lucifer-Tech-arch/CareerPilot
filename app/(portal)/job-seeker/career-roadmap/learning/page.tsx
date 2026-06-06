import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Learning Plan" };

export default function LearningPlanPage() {
  return (
    <PlaceholderPageContent
      title="Learning Plan"
      description="Follow a structured learning plan to reach your career goals faster."
    />
  );
}
