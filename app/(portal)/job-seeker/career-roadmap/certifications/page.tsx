import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Certifications" };

export default function CertificationsPage() {
  return (
    <PlaceholderPageContent
      title="Certifications"
      description="Plan and track certifications that boost your career profile."
    />
  );
}
