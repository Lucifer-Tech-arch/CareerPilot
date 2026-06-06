import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Resume Checker" };

export default function ResumeCheckerPage() {
  return (
    <PlaceholderPageContent
      title="Resume Checker"
      description="Analyze your resume for ATS compatibility and improvement tips."
    />
  );
}
