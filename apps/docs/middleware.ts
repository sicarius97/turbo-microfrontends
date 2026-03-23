import { type NextRequest, NextResponse } from "next/server";
import { microfrontendsMiddleware } from "@turbo-microfrontends/sdk/next/middleware";

export function middleware(request: NextRequest) {
  const mfeResponse = microfrontendsMiddleware(request);
  if (mfeResponse) return mfeResponse;
  return NextResponse.next();
}

export const config = {
  matcher: ["/.well-known/microfrontends/:path*"],
};
