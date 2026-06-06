import type { JobSeekerNavItem } from "./types";

export const JOB_SEEKER_THEME = {
  primary: "#2A65F5",
  accent: "#19D7B5",
  sidebar: "#FFFFFF",
  sidebarBorder: "#E5E7EB",
  sidebarHover: "#F3F4F6",
  sidebarActive: "#EFF6FF",
} as const;

export const SIDEBAR_WIDTH_EXPANDED = 260;
export const SIDEBAR_WIDTH_COLLAPSED = 76;

export const MOCK_USER = {
  firstName: "Krishna",
  lastName: "Goswami",
  fullName: "Krishna Goswami",
  email: "krishna.goswami@email.com",
  role: "Candidate",
  avatarInitials: "KG",
  profileCompletion: 30,
};

export const jobSeekerNavItems: JobSeekerNavItem[] = [
  { label: "Dashboard", href: "/job-seeker/dashboard", icon: "layout-dashboard" },
  { label: "My Profile", href: "/job-seeker/profile", icon: "user" },
  { label: "Resume", href: "/job-seeker/resume", icon: "file-text" },
  { label: "Resume Builder", href: "/job-seeker/resume-builder", icon: "file-plus" },
  { label: "Resume Checker", href: "/job-seeker/resume-checker", icon: "file-check" },
  { label: "AI Tools", href: "/job-seeker/ai-tools", icon: "sparkles" },
  { label: "AI Career Coach", href: "/job-seeker/ai-career-coach", icon: "bot" },
  {
    label: "Career Roadmap",
    href: "/job-seeker/career-roadmap",
    icon: "map",
    children: [
      { label: "Overview", href: "/job-seeker/career-roadmap", icon: "compass" },
      { label: "New Roadmap", href: "/job-seeker/career-roadmap/new", icon: "plus" },
      { label: "Saved Roadmaps", href: "/job-seeker/career-roadmap/saved", icon: "folder" },
      {
        label: "Progress Tracker",
        href: "/job-seeker/career-roadmap/progress",
        icon: "trending-up",
      },
      {
        label: "Skill Gap Analysis",
        href: "/job-seeker/career-roadmap/skill-gap",
        icon: "zap",
      },
      {
        label: "Certifications",
        href: "/job-seeker/career-roadmap/certifications",
        icon: "award",
      },
      { label: "Milestones", href: "/job-seeker/career-roadmap/milestones", icon: "list-checks" },
      { label: "Journal", href: "/job-seeker/career-roadmap/journal", icon: "book-open" },
    ],
  },
  { label: "Matching Jobs", href: "/job-seeker/matching-jobs", icon: "target" },
  { label: "Saved Jobs", href: "/job-seeker/saved-jobs", icon: "heart" },
  { label: "Applications", href: "/job-seeker/applications", icon: "briefcase" },
  { label: "Interview Trainer", href: "/job-seeker/interview-trainer", icon: "message-square" },
  { label: "Video Interviews", href: "/job-seeker/video-interviews", icon: "video" },
  { label: "Support", href: "/job-seeker/support", icon: "headphones" },
  { label: "Change Password", href: "/job-seeker/change-password", icon: "lock" },
];
