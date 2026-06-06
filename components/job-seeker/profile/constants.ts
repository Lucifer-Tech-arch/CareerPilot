import type { ProfileTab } from "./types";

export const PROFILE_TABS: ProfileTab[] = [
  { id: "personal", label: "Personal", icon: "user" },
  { id: "summary", label: "Summary", icon: "file-text" },
  { id: "work", label: "Work", icon: "briefcase" },
  { id: "education", label: "Education", icon: "graduation-cap" },
  { id: "languages", label: "Languages", icon: "globe" },
  { id: "resume", label: "Resume", icon: "upload" },
];

export const JOB_SEARCH_STATUS_OPTIONS = [
  "Actively Looking",
  "Open to Offers",
  "Not Looking",
  "Employed — Open",
];

export const PROFICIENCY_OPTIONS = [
  "Basic",
  "Conversational",
  "Fluent",
  "Native",
];

export const DEGREE_OPTIONS = [
  "High School",
  "Associate",
  "Bachelor's",
  "Master's",
  "PhD",
  "Certificate",
  "Other",
];

export const MOCK_PROFILE = {
  firstName: "Krishna",
  lastName: "Goswami",
  email: "www.goswamikrishna687@gmail.com",
  phone: "",
  professionalSummary: "",
  currentJobTitle: "",
  experienceYears: "0",
  jobSearchStatus: "Actively Looking",
  desiredRole: "",
  desiredLocation: "",
  salaryMin: "",
  salaryMax: "",
  memberSince: "2026",
  profileStrength: 30,
  resumeStatus: "Matched",
};
