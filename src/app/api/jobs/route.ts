import { getJobsController } from "@/backend/controllers/job.controller"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request:NextRequest) {
  const result = await getJobsController(request);
  return NextResponse.json(result);
}