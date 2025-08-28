import { cookies, headers } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const requestHeaders = new Headers(req.headers);
  console.log("requestHeaders", requestHeaders.get("Authorization"));

  const headersList = await headers();
  console.log("Headers:", headersList.get("Authorization"));

  const theme = req.cookies.get("theme");
  console.log("Theme:", theme);

  const cookieStore = await cookies();
  cookieStore.set("resultsPage", "20");
  console.log("cookieStore", cookieStore.get("resultsPage"));

  return new Response("<h1>Profile API Data</h1>", {
    headers: {
      "Content-Type": "text/html",
      "Set-Cookie": "theme=dark",
    },
  });
}
