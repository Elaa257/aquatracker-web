import { NextRequest, NextResponse } from "next/server";
import { create, createPerformance } from "@/services/trainings";
import { handleError } from "@/app/api/_lib/routeHandler";

export async function POST(req: NextRequest) {
  try {
    const { groupId, childId, swimStyle, distanceM, date, timeMS, feedback } =
      await req.json();
    const training = await create({ groupId, date });
    const performance = await createPerformance(training.id, {
      childId,
      swimStyle,
      distanceM,
      timeMS,
      feedback,
    });
    return NextResponse.json(performance, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
