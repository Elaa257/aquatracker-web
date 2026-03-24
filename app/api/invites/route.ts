import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/client";
import { getToken } from "@/lib/sessions";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = await getToken();
    const data = await apiFetch("/invites", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
