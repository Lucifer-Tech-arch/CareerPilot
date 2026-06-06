import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "AI Career Coach" };

export default function AiCareerCoachPage() {
  return (
    <PlaceholderPageContent
      title="AI Career Coach"
      description="Get personalized career guidance and actionable next steps from AI."
    />
  );
}
