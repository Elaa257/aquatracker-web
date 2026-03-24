import { NextRequest, NextResponse } from "next/server";
import { removeMember } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; userId: string }> },
) {
  try {
    const { id, userId } = await params;
    await removeMember(Number(id), Number(userId));
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
