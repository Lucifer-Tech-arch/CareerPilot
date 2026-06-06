"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { NotificationButton } from "./NotificationButton";
import { ProfileDropdown } from "./ProfileDropdown";
import { JobSeekerSidebar } from "./JobSeekerSidebar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

type JobSeekerNavbarProps = {
  title?: string;
};

export function JobSeekerNavbar({ title = "Job Seeker Portal" }: JobSeekerNavbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200/80 bg-white/90 px-4 backdrop-blur-md lg:px-6">
      <div className="flex items-center gap-3">
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] p-0">
            <JobSeekerSidebar
              mobile
              onNavigate={() => setMobileNavOpen(false)}
            />
          </SheetContent>
        </Sheet>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2A65F5]">
            Career Pilot
          </p>
          <h1 className="text-base font-bold text-gray-900 sm:text-lg">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <NotificationButton />
        <div className="hidden h-8 w-px bg-gray-200 sm:block" />
        <ProfileDropdown
          open={profileOpen}
          onToggle={() => setProfileOpen((prev) => !prev)}
          onClose={() => setProfileOpen(false)}
        />
      </div>
    </header>
  );
}
