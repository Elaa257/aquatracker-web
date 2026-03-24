import { NextRequest, NextResponse } from "next/server";
import { get, update, remove } from "@/services/users";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await get(Number(id));
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await req.json();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { currentPassword: _currentPassword, ...data } = body;
    const updated = await update(Number(id), data);
    return NextResponse.json(updated);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(
  _req: NextRequest,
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
