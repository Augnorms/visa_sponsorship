import { getSingleJobController } from "@/backend/controllers/job.controller"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest,{ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getSingleJobController(id);
  return NextResponse.json(result);
}
