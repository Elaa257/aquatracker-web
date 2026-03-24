import { NextResponse } from "next/server";

export function handleError(e: unknown): NextResponse {
  const message = e instanceof Error ? e.message : "Internal server error";
  if (
    message.toLowerCase().includes("unauthorized") ||
    message.includes("No session token")
  ) {
    return NextResponse.json({ error: message }, { status: 401 });
  }
  if (message.toLowerCase().includes("not found")) {
    return NextResponse.json({ error: message }, { status: 404 });
  }
  return NextResponse.json({ error: message }, { status: 500 });
}
