import { NextRequest, NextResponse } from "next/server";
import { getChildrenPerformances } from "@/services/users";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getChildrenPerformances(Number(id));
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}
