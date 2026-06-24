import { getCanadaJobsController } from "@/backend/controllers/canada_jobs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const result = await getCanadaJobsController();
  return NextResponse.json(result);
}
