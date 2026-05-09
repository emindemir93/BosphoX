import { NextResponse } from "next/server";

export const runtime = "edge";

/** IAB app-ads.txt — root path required by AdMob / store policy crawlers. */
const APP_ADS_TXT =
  "google.com, pub-9087798433057514, DIRECT, f08c47fec0942fa0\n";

export async function GET() {
  return new NextResponse(APP_ADS_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
