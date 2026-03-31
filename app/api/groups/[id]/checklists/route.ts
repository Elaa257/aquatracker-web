import { NextRequest, NextResponse } from "next/server";
import { getChecklists, createChecklist } from "@/services/groups";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getChecklists(Number(id));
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
    const body = await req.json();
    const data = await createChecklist(Number(id), { name: body.name });
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
