import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Skill Path" };

export default function SkillPathPage() {
  return (
    <PlaceholderPageContent
      title="Skill Path"
      description="Discover skills to learn based on your target role and experience level."
    />
  );
}
