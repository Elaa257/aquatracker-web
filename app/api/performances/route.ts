import { NextRequest, NextResponse } from "next/server";
import { create, getAll } from "@/services/performances";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("childId") ?? searchParams.get("userId");
    const swimStyle = searchParams.get("swimStyle");
    const data = await getAll({
      ...(userId ? { userId: Number(userId) } : {}),
      ...(swimStyle ? { swimStyle } : {}),
    });
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const {
      groupId,
      childId,
      swimStyle,
      type,
      distanceM,
      date,
      timeMS,
      feedback,
    } = await req.json();
    const performance = await create({
      groupId,
      childId,
      swimStyle,
      distanceM,
      type,
      date,
      timeMS,
      feedback,
    });
    return NextResponse.json(performance, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
