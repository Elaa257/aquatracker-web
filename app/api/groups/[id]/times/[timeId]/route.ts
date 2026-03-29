import { NextRequest, NextResponse } from "next/server";
import { updateGroupTime, deleteGroupTime } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; timeId: string }> },
) {
  try {
    const { id, timeId } = await params;
    const body = await req.json();
    await updateGroupTime(Number(id), Number(timeId), body);
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; timeId: string }> },
) {
  try {
    const { id, timeId } = await params;
    await deleteGroupTime(Number(id), Number(timeId));
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
