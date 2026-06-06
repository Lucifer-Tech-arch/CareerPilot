"use client";

import { useEffect, useState } from "react";
import {
  SIDEBAR_WIDTH_COLLAPSED,
  SIDEBAR_WIDTH_EXPANDED,
} from "../constants";
import { JobSeekerNavbar } from "./JobSeekerNavbar";
import { JobSeekerSidebar } from "./JobSeekerSidebar";

type JobSeekerShellProps = {
  children: React.ReactNode;
  title?: string;
};

export function JobSeekerShell({ children, title }: JobSeekerShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed
    ? SIDEBAR_WIDTH_COLLAPSED
    : SIDEBAR_WIDTH_EXPANDED;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="h-screen overflow-hidden bg-[#F4F7FB]"
      style={{ ["--sidebar-width" as string]: `${sidebarWidth}px` }}
    >
      <div className="hidden lg:block">
        <JobSeekerSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
      </div>

      <div className="relative z-0 flex h-screen flex-col overflow-hidden transition-[margin] duration-300 lg:ml-[var(--sidebar-width)]">
        <JobSeekerNavbar title={title} />
        <main
          id="job-seeker-main-scroll"
          className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
