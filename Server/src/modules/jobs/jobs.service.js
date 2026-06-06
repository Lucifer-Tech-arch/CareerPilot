import axiosInstance from "../../utils/axiosInstance.js";

export const fetchJobsFromRapidAPI = async ({
  query,
  page = 1,
  num_pages = 1,
  country,
  date_posted = "all",
}) => {
  try {
    const params = {
      query,
      page,
      num_pages,
      date_posted,
    };

    if (country) {
      params.country = country;
    }

    const response = await axiosInstance.get(
      "https://jsearch.p.rapidapi.com/search",
      {
        params,

        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
          Accept: "application/json",
          "User-Agent": "Mozilla/5.0",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("RapidAPI Error:", error?.response?.data || error.message);

    throw new Error("Failed to fetch jobs");
  }
};