import { NextRequest, NextResponse } from "next/server";
import { getForGroupMember, createForGroupMember } from "@/services/goals";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; userId: string }> },
) {
  try {
    const { id, userId } = await params;
    const data = await getForGroupMember(Number(id), Number(userId));
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; userId: string }> },
) {
  try {
    const { id, userId } = await params;
    const body = await req.json();
    const data = await createForGroupMember(Number(id), Number(userId), body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
