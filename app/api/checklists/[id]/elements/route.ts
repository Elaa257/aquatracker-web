import { NextRequest, NextResponse } from "next/server";
import { createElement } from "@/services/checklists";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { text } = await request.json();
    await createElement(Number(id), text);
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}
