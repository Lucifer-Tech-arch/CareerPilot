import type { Metadata } from "next";
import { DashboardPageContent } from "@/components/job-seeker/dashboard/DashboardPageContent";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function JobSeekerDashboardPage() {
  return <DashboardPageContent />;
}
