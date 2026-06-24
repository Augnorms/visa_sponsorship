import axios from "axios";
import * as cheerio from "cheerio";
import https from "https";
import supabase from "../models";

const httpClient = axios.create({
  timeout: 15000,
  httpsAgent: new https.Agent({ keepAlive: false }),
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    Connection: "close",
  },
});

export async function collectCanadaJobs() {
  const jobs: any[] = [];

  for (let page = 1; page <= 5; page++) {
    const url = `https://www.jobbank.gc.ca/jobsearch/jobsearch?fsrc=32&page=${page}&sort=M`;

    const response = await httpClient.get(url);
    const $ = cheerio.load(response.data);

    const articles = $("article").toArray();

    for (const element of articles) {
      const card = $(element);

      const lmiaText = card
        .find(".jobLMIAflag")
        .text()
        .replace(/\s+/g, " ")
        .trim();

      if (!lmiaText) continue;

      const title = card.find(".noctitle").text().replace(/\s+/g, " ").trim();
      const companyName = card.find(".business").text().trim();

      const location = card
        .find(".location")
        .text()
        .replace("Location", "")
        .replace(/\s+/g, " ")
        .trim();

      const salary = card
        .find(".salary")
        .text()
        .replace("Salary", "")
        .replace(/\s+/g, " ")
        .trim();

      const externalJobId = card
        .find(".source")
        .text()
        .replace("Job Bank", "")
        .replace("Job number:", "")
        .replace(/\s+/g, " ")
        .trim();

      const linkPath = card.find("a.resultJobItem").attr("href");

      const applyUrl = linkPath
        ? `https://www.jobbank.gc.ca${linkPath}`
        : null;

      const sponsorshipStatus = lmiaText.toLowerCase().includes("approved")
        ? "lmia_approved"
        : "lmia_requested";

      jobs.push({
        title,
        company_name: companyName,
        location,
        country: "Canada",
        salary,
        apply_url: applyUrl,
        external_job_id: externalJobId,
        sponsorship_status: sponsorshipStatus,
        sponsorship_score: sponsorshipStatus === "lmia_approved" ? 95 : 85,
        expires_at_text: null,
        scraped_at: new Date().toISOString(),
        last_seen_at: new Date().toISOString(),
        is_active: true,
      });
    }
  }

  const uniqueJobs = Array.from(
    new Map(jobs.map((job) => [job.external_job_id, job])).values()
  );

  const { data, error } = await supabase
    .from("jobs")
    .upsert(uniqueJobs, {
      onConflict: "external_job_id",
    })
    .select();

  if (error) {
    throw new Error(error.message);
  }

  return {
    pagesScanned: 5,
    jobsFound: uniqueJobs.length,
    jobs: data,
  };
}