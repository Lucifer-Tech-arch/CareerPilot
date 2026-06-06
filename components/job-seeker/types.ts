export type JobSeekerNavChild = {
  label: string;
  href: string;
  icon?: string;
};

export type JobSeekerNavItem = {
  label: string;
  href: string;
  icon: string;
  children?: JobSeekerNavChild[];
};

export type DashboardKpi = {
  label: string;
  value: number | string;
  subtext?: string;
  icon: string;
  iconBg: string;
  iconColor: string;
};

export type TopMatchJob = {
  id: string;
  rank: number;
  title: string;
  company: string;
  location: string;
  matchPercent: number;
};

export type ProfileStrengthItem = {
  label: string;
  completed: boolean;
  href: string;
};

export type ActivityItem = {
  id: string;
  title: string;
  company: string;
  status: string;
  date: string;
};

export type ChartDataPoint = {
  label: string;
  value: number;
};
