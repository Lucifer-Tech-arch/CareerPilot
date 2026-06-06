import type { Metadata } from "next";
import { PlaceholderPageContent } from "@/components/job-seeker/PlaceholderPageContent";

export const metadata: Metadata = { title: "Change Password" };

export default function ChangePasswordPage() {
  return (
    <PlaceholderPageContent
      title="Change Password"
      description="Update your account password to keep your profile secure."
    />
  );
}
