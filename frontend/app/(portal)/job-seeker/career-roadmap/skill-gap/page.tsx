import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Skill Gap Analysis" };

export default function SkillGapPage() {
  return (
    <PlaceholderPageContent
      title="Skill Gap Analysis"
      description="Identify skills you need to reach your target role faster."
    />
  );
}
