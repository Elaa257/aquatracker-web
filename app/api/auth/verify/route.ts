import { NextResponse } from "next/server";
import { verify } from "@/services/auth";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET() {
  try {
    const data = await verify();
    return NextResponse.json({ verified: data });
  } catch (e) {
    return handleError(e);
  }
}
