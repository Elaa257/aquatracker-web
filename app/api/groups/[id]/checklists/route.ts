import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET() {
  try {
    throw new Error("Not implemented: no backend endpoint");
  } catch (e) {
    return handleError(e);
  }
}
