import { NextRequest, NextResponse } from "next/server";
import { get, update, remove } from "@/services/checklists";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const checklist = await get(Number(id));
    return NextResponse.json({ checklist });
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { name } = await request.json();
    await update(Number(id), name);
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await remove(Number(id));
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
