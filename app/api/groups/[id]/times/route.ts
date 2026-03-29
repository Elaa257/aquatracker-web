import { NextRequest, NextResponse } from "next/server";
import { createGroupTime } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const data = await createGroupTime(Number(id), body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
