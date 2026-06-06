export type ProfileTabId =
  | "personal"
  | "summary"
  | "work"
  | "education"
  | "languages"
  | "resume";

export type ProfileTab = {
  id: ProfileTabId;
  label: string;
  icon: string;
};

export type SkillTag = {
  id: string;
  name: string;
};

export type WorkExperience = {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

export type EducationEntry = {
  id: string;
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  completionYear: string;
  gpa: string;
  description: string;
};

export type LanguageEntry = {
  id: string;
  language: string;
  proficiency: string;
};
