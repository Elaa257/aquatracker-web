import { NextRequest, NextResponse } from "next/server";
import { updateElement, removeElement } from "@/services/checklists";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ elementId: string }> },
) {
  try {
    const { elementId } = await params;
    const { text } = await request.json();
    await updateElement(Number(elementId), text);
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ elementId: string }> },
) {
  try {
    const { elementId } = await params;
    await removeElement(Number(elementId));
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
