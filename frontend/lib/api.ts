import type {
  ApiJob,
  JobListing,
  JobsSearchParams,
  JobsSearchResponse,
} from "@/components/jobs/types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(
      response.status,
      (body as { error?: string }).error ?? response.statusText
    );
  }

  return body as T;
}

export async function searchJobs(
  params: JobsSearchParams = {}
): Promise<JobsSearchResponse> {
  const searchParams = new URLSearchParams();

  if (params.query?.trim()) {
    searchParams.set("query", params.query.trim());
  }
  if (params.page) searchParams.set("page", String(params.page));
  if (params.num_pages) searchParams.set("num_pages", String(params.num_pages));
  if (params.country) searchParams.set("country", params.country);
  if (params.date_posted && params.date_posted !== "all") {
    searchParams.set("date_posted", params.date_posted);
  }

  const queryString = searchParams.toString();

  return request<JobsSearchResponse>(
    `/api/v1/jobs/search${queryString ? `?${queryString}` : ""}`
  );
}

export { BASE_URL };
