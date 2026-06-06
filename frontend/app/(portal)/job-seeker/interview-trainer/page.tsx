import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Interview Trainer" };

export default function InterviewTrainerPage() {
  return (
    <PlaceholderPageContent
      title="Interview Trainer"
      description="Practice interview questions and improve your responses with AI."
    />
  );
}
