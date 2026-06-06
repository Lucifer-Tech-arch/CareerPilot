import type { Metadata } from "next";
import "@/styles/job-seeker-scrollbar.css";
import { JobSeekerShell } from "@/components/job-seeker/layout/JobSeekerShell";

export const metadata: Metadata = {
  title: "Job Seeker Portal",
  description: "Manage your career journey with Career Pilot",
};

export default function JobSeekerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <JobSeekerShell>{children}</JobSeekerShell>;
}
