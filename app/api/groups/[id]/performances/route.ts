import { NextRequest, NextResponse } from "next/server";
import { getPerformances } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const childId = _req.nextUrl.searchParams.get("childId");
    const filters = childId ? { childId: Number(childId) } : undefined;
    const data = await getPerformances(Number(id), filters);
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}
