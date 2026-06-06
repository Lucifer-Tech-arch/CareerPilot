import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Video Interviews" };

export default function VideoInterviewsPage() {
  return (
    <PlaceholderPageContent
      title="Video Interviews"
      description="Schedule and review video interview sessions."
    />
  );
}
