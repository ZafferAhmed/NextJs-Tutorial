import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// custom matcher config
// export function middleware(request: NextRequest) {
//   return NextResponse.redirect(new URL("/", request.url));
// }

// export const config = {
//   matcher: "/profile",
// };

// conditional statement
// export function middleware(request: NextRequest) {
//     if(request.nextUrl.pathname === "/profile"){
//         // we can add redirect to the change the URL to /hello
//         // for adding rewrite to the URL, then the URL will be /hello
//         return NextResponse.rewrite(new URL("/hello", request.nextUrl));
//     }
// }

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const themePreference = request.cookies.get("theme");
  if (!themePreference) {
    response.cookies.set("theme", "dark");
  }
  response.headers.set("custom-header", "custom-value");
  return response;
}
