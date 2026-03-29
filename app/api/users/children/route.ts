import { createChild } from "@/services/users";
import { NextRequest, NextResponse } from "next/server";
import { handleError } from "../../_lib/routeHandler";

export async function POST(
  req: NextRequest,
) {
  try {
    const body = await req.json();
    const data = await createChild(body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
