import { NextRequest, NextResponse } from "next/server";
import { protect } from "./lib/auth";

const createRouteMatcher = (paths: string[]) => {
  return (req: NextRequest) => {
    const { pathname } = new URL(req.url);
    if (pathname === "/") {
      return true;
    }
    return paths.some((path) => {
      if (path.endsWith("/*")) {
        const basePath = path.slice(0, -2);
        return pathname.startsWith(basePath);
      }
      return pathname === path;
    });
  };
};

const isPublicRoute = createRouteMatcher([
  "/login",
  "/register/*",
  "/",
  "/join",
  "/impressum",
  "/privacy",
]);
export default async function proxy(req: NextRequest) {
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("session")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    await protect();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
