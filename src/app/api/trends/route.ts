import { NextResponse } from "next/server";

// SPRINT TODO (Researcher): { market, flags } → runActor(trend scraper) + findLocalEquivalents
export async function POST() {
  return NextResponse.json(
    { ok: false, todo: "Wire Apify trend scrape + Exa equivalents here during the sprint" },
    { status: 501 },
  );
}
