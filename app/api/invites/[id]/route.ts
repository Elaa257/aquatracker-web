import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/client";
import { getToken } from "@/lib/sessions";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const token = await getToken();
    await apiFetch(`/invites/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    return handleError(e);
  }
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const token = await getToken();
    const invite = await apiFetch(`/invites/${id}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(invite);
  } catch (e) {
    return handleError(e);
  }
}
