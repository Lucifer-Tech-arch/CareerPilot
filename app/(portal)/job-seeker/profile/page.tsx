import type { Metadata } from "next";
import { ProfilePageContent } from "@/components/job-seeker/profile/ProfilePageContent";

export const metadata: Metadata = { title: "My Profile" };

export default function ProfilePage() {
  return <ProfilePageContent />;
}
