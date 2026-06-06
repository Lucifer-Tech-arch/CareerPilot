import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <PlaceholderPageContent
      title="Resume"
      description="Upload and manage your resume versions for applications."
    />
  );
}
