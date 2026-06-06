import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Resume Builder" };

export default function ResumeBuilderPage() {
  return (
    <PlaceholderPageContent
      title="Resume Builder"
      description="Build ATS-friendly resumes with AI-powered suggestions and templates."
    />
  );
}
