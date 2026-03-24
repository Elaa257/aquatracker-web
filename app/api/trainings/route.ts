import { NextRequest, NextResponse } from "next/server";
import { create } from "@/services/trainings";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = await create(body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
