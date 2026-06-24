import { collectCanadaJobs } from "@/backend/services/canada_job_service";

export async function getCanadaJobsController() {
    const result = await collectCanadaJobs();

    return {
        success: true,
        message: "Canada page fetched",
        data: result,
    };
}