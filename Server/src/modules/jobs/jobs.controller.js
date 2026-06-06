import { fetchJobsFromRapidAPI } from "./jobs.service.js";

export const getJobs = async (req, res) => {
    const { query, page, num_pages, country, date_posted } = req.query;
    try {
        const jobsData = await fetchJobsFromRapidAPI({
            query: query?.trim() || "jobs",
            page: parseInt(page) || 1,
            num_pages: parseInt(num_pages) || 1,
            ...(country && { country }),
            date_posted: date_posted || "all",
        });
        res.status(200).json({
            success: true,
            count: jobsData?.data?.length || 0,
            data: jobsData.data,
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}