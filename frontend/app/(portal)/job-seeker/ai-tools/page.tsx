import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "AI Tools" };

export default function AiToolsPage() {
  return (
    <PlaceholderPageContent
      title="AI Tools"
      description="Access AI-powered career tools including resume analysis and interview prep."
    />
  );
}
