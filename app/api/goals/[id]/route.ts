import { handleError } from "@/app/api/_lib/routeHandler";

export async function GET() {
  try {
    throw new Error("Not implemented");
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT() {
  try {
    throw new Error("Not implemented");
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE() {
  try {
    throw new Error("Not implemented");
  } catch (e) {
    return handleError(e);
  }
}
