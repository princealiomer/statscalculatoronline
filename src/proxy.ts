import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Permanent www → apex (308). Prefer this over a temporary 307. */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? "";
  if (host === "www.statscalculatoronline.com") {
    const url = request.nextUrl.clone();
    url.hostname = "statscalculatoronline.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
