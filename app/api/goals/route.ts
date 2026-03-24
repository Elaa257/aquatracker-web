import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET() {
  try {
    throw new Error("Not implemented");
  } catch (e) {
    return handleError(e);
  }
}

export async function POST() {
  try {
    throw new Error("Not implemented");
  } catch (e) {
    return handleError(e);
  }
}
