import { NextRequest, NextResponse } from "next/server";
import { getAll } from "@/services/performances";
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
