import type { ApiJob, JobListing } from "@/components/jobs/types";

const COMPANY_COLORS = [
  "bg-indigo-500",
  "bg-violet-500",
  "bg-cyan-600",
  "bg-emerald-600",
  "bg-blue-600",
  "bg-orange-500",
  "bg-rose-500",
  "bg-teal-600",
];

function getCompanyInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/);
  if (words.length === 0) return "CP";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

function getCompanyColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COMPANY_COLORS[Math.abs(hash) % COMPANY_COLORS.length];
}

function inferLevel(title: string): string {
  const normalized = title.toLowerCase();
  if (
    normalized.includes("senior") ||
    normalized.includes("sr.") ||
    normalized.includes("sr ") ||
    normalized.includes("staff")
  ) {
    return "Senior";
  }
  if (
    normalized.includes("junior") ||
    normalized.includes("entry") ||
    normalized.includes("intern")
  ) {
    return "Entry-level";
  }
  if (normalized.includes("mid")) return "Mid-level";
  return "Not specified";
}

function formatSalary(job: ApiJob): string | undefined {
  if (job.job_salary_string) return job.job_salary_string;
  if (job.job_min_salary != null && job.job_max_salary != null) {
    const period = job.job_salary_period
      ? ` / ${job.job_salary_period.toLowerCase()}`
      : "";
    return `$${job.job_min_salary.toLocaleString()} – $${job.job_max_salary.toLocaleString()}${period}`;
  }
  if (job.job_min_salary != null) {
    return `From $${job.job_min_salary.toLocaleString()}`;
  }
  return undefined;
}

function getDescriptionPreview(description: string): string {
  const cleaned = description.replace(/\s+/g, " ").trim();
  return cleaned.length > 160 ? `${cleaned.slice(0, 160)}…` : cleaned;
}

export function mapApiJobToListing(job: ApiJob): JobListing {
  const tag: JobListing["tag"] = job.job_apply_is_direct
    ? "quick-apply"
    : job.job_is_remote
      ? "remote"
      : undefined;

  return {
    id: job.job_id,
    title: job.job_title,
    company: job.employer_name,
    companyLogo: job.employer_logo,
    companyInitials: getCompanyInitials(job.employer_name),
    companyColor: getCompanyColor(job.employer_name),
    postedAt: job.job_posted_at,
    tag,
    salary: formatSalary(job),
    location: job.job_is_remote ? "Remote" : job.job_location,
    jobType: job.job_employment_type,
    level: inferLevel(job.job_title),
    description: getDescriptionPreview(job.job_description),
    fullDescription: job.job_description,
    isRemote: job.job_is_remote,
    source: job.job_publisher,
    applyLink: job.job_apply_link,
    country: job.job_country,
    benefits: job.job_benefits_strings,
  };
}

export function mapApiJobsToListings(jobs: ApiJob[]): JobListing[] {
  return jobs.map(mapApiJobToListing);
}

export function normalizeJobDescription(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("•") || trimmed.startsWith("·")) {
        return `- ${trimmed.slice(1).trim()}`;
      }
      return trimmed;
    })
    .filter(Boolean)
    .join("\n\n");
}
