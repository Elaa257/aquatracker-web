import { joinClub } from "@/services/clubs";
import { NextRequest, NextResponse } from "next/server";
import { handleError } from "../../_lib/routeHandler";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = await joinClub(body.clubId);
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}
