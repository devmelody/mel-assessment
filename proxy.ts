// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

export function proxy() {
  // const { pathname } = req.nextUrl;
  // if (pathname === "/") {
  //   const loginUrl = req.nextUrl.clone();
  //   loginUrl.pathname = "/auth/login";
  //   return NextResponse.redirect(loginUrl);
  // }
  // return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
