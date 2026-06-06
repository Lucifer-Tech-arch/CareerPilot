import { Metadata } from "next";
import { JobsPageContent } from "@/components/jobs/JobsPageContent";

export const metadata: Metadata = {
  title: "Jobs",
  description:
    "Browse free job listings on Career Pilot. Find local and remote opportunities from employers worldwide.",
};

export default function JobsPage() {
  return <JobsPageContent />;
}
