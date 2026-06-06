"use client";

import { useState } from "react";
import { ProfileHeroBanner } from "./ProfileHeroBanner";
import { ProfileTabs } from "./ProfileTabs";
import { PersonalTab } from "./tabs/PersonalTab";
import { SummaryTab } from "./tabs/SummaryTab";
import { WorkTab } from "./tabs/WorkTab";
import { EducationTab } from "./tabs/EducationTab";
import { LanguagesTab } from "./tabs/LanguagesTab";
import { ResumeTab } from "./tabs/ResumeTab";
import type { ProfileTabId } from "./types";

function ProfileTabPanel({ tab }: { tab: ProfileTabId }) {
  switch (tab) {
    case "personal":
      return <PersonalTab />;
    case "summary":
      return <SummaryTab />;
    case "work":
      return <WorkTab />;
    case "education":
      return <EducationTab />;
    case "languages":
      return <LanguagesTab />;
    case "resume":
      return <ResumeTab />;
    default:
      return <PersonalTab />;
  }
}

export function ProfilePageContent() {
  const [activeTab, setActiveTab] = useState<ProfileTabId>("personal");

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <ProfileHeroBanner />
      <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <ProfileTabPanel tab={activeTab} />
    </div>
  );
}
