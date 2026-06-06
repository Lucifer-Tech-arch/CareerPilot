export type ApiJob = {
  job_id: string;
  job_title: string;
  employer_name: string;
  employer_logo: string | null;
  employer_website: string | null;
  job_publisher: string;
  job_employment_type: string;
  job_employment_types: string[];
  job_apply_link: string;
  job_apply_is_direct: boolean;
  apply_options: {
    apply_link: string;
    is_direct: boolean;
    publisher: string;
  }[];
  job_description: string;
  job_is_remote: boolean;
  job_posted_at: string;
  job_posted_at_timestamp: number;
  job_posted_at_datetime_utc: string;
  job_location: string;
  job_city: string | null;
  job_state: string | null;
  job_country: string | null;
  job_latitude: number | null;
  job_longitude: number | null;
  job_benefits: string[] | null;
  job_benefits_strings: string[] | null;
  job_google_link: string;
  job_salary: unknown;
  job_salary_string: string | null;
  job_min_salary: number | null;
  job_max_salary: number | null;
  job_salary_period: string | null;
  job_highlights: Record<string, unknown>;
  job_onet_soc: string | null;
  job_onet_job_zone: string | null;
  employer_reviews: unknown;
};

export type JobsSearchResponse = {
  success: boolean;
  count: number;
  data: ApiJob[];
};

export type JobTag = "quick-apply" | "featured" | "remote";

export type JobListing = {
  id: string;
  title: string;
  company: string;
  companyLogo: string | null;
  companyInitials: string;
  companyColor: string;
  postedAt: string;
  tag?: JobTag;
  salary?: string;
  location: string;
  jobType: string;
  level: string;
  description: string;
  fullDescription: string;
  isRemote: boolean;
  source: string;
  applyLink: string;
  country: string | null;
  benefits: string[] | null;
};

export type JobFilters = {
  keyword: string;
  location: string;
  salary: string;
  country: string;
  jobType: string;
  level: string;
  postedWithin: string;
  source: string;
  remoteOnly: boolean;
  aiSearch: boolean;
};

export const defaultJobFilters: JobFilters = {
  keyword: "",
  location: "",
  salary: "all",
  country: "all",
  jobType: "all",
  level: "all",
  postedWithin: "all",
  source: "all",
  remoteOnly: false,
  aiSearch: false,
};

export type JobsSearchParams = {
  query?: string;
  page?: number;
  num_pages?: number;
  country?: string;
  date_posted?: string;
};
