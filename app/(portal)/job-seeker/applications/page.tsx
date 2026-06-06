import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return (
    <PlaceholderPageContent
      title="Applications"
      description="Track submitted applications, statuses, and follow-ups in one dashboard."
    />
  );
}
