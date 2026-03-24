import { NextResponse } from "next/server";
import { getProfile } from "@/services/auth";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET() {
  try {
    const data = await getProfile();
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}
