import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <PlaceholderPageContent
      title="Support"
      description="Get help from our support team whenever you need assistance."
    />
  );
}
