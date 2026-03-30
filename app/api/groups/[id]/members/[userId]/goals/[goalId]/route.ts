import { NextRequest, NextResponse } from "next/server";
import { updateForGroupMember } from "@/services/goals";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function PUT(
  req: NextRequest,
  {
    params,
  }: { params: Promise<{ id: string; userId: string; goalId: string }> },
) {
  try {
    const { id, userId, goalId } = await params;
    const body = await req.json();
    await updateForGroupMember(
      Number(id),
      Number(userId),
      Number(goalId),
      body,
    );
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
