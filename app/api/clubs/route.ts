import { NextRequest, NextResponse } from "next/server";
import { getAll, create } from "@/services/clubs";
import { handleError } from "@/app/api/_lib/routeHandler";
import { Club } from "@/types/dto/Club";

export async function GET() {
  try {
    const data = await getAll();
    return NextResponse.json(data)
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = await create(body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
