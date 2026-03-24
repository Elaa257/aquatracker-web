import { NextRequest, NextResponse } from "next/server";
import { getMembers, addMember } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getMembers(Number(id));
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { userId } = await req.json();
    await addMember(Number(id), Number(userId));
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
