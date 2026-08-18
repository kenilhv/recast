import { NextResponse } from "next/server";
import { runActor } from "@/lib/apify";

export const maxDuration = 120;

/* Live market pulse via Apify Google Search scraper (jp locale) —
   what the target market is searching/seeing right now. */
export async function POST(req: Request) {
  try {
    const { query = "McDonalds Japan trending campaign", market = "jp" } = await req.json();
    const items = await runActor<Record<string, unknown>>("apify~google-search-scraper", {
      queries: query,
      countryCode: market,
      resultsPerPage: 10,
      maxPagesPerQuery: 1,
    });
    type Organic = { title?: string; url?: string };
    const organic: Organic[] = items.flatMap(
      (it) => (it.organicResults as Organic[] | undefined) ?? [],
    );
    const trends = (organic.length ? organic : (items as Organic[]))
      .filter((r) => r.title && r.url)
      .slice(0, 5)
      .map((r) => ({ title: r.title!, url: r.url! }));
    return NextResponse.json({ ok: true, trends });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
