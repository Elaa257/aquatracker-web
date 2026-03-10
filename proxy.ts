import { NextRequest, NextResponse } from "next/server";

const createRouteMatcher = (paths: string[]) => {
    return (req: NextRequest) => {
        const { pathname } = new URL(req.url);
        if (pathname === "/") {
            return true;
        }
        return paths.some(path => pathname === path);
    }
}


const isPublicRoute = createRouteMatcher(["/login", "/register", "/"]);
export default async function proxy(req: NextRequest) {

    if (isPublicRoute(req)) {
        return NextResponse.next();
    }

    const token = req.cookies.get("session")?.value;
    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // check if token is expired
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload));
    const currentTime = Math.floor(Date.now() / 1000);
    if (decoded.exp < currentTime) {
        // clear session cookie
        const response = NextResponse.redirect(new URL("/login", req.url));
        response.cookies.delete("session");
        return response;
    }

    return NextResponse.next();
}  

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}