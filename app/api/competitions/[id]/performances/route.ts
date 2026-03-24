import { NextRequest, NextResponse } from "next/server";
import { getPerformances, createPerformance } from "@/services/competitions";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getPerformances(Number(id));
    return NextResponse.json(data);
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const data = await createPerformance(Number(id), body);
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
