import { NextResponse } from "next/server";
import { analyzeAd } from "@/lib/gemini";
import { exa } from "@/lib/exa";

export const maxDuration = 120;

export async function POST(req: Request) {
  try {
    const { videoUrl, targetMarket = "Japan" } = await req.json();
    if (!videoUrl) {
      return NextResponse.json({ ok: false, error: "videoUrl required" }, { status: 400 });
    }
    const analysis = await analyzeAd(videoUrl, targetMarket);

    // Exa fast search: one receipt per flagged scene (the differentiator —
    // every cultural decision carries a live citation).
    await Promise.all(
      analysis.scenes
        .filter((s) => s.culturalFlags.length > 0)
        .slice(0, 6)
        .map(async (scene) => {
          try {
            const r = await exa.search(
              `${scene.culturalFlags[0]} equivalent in ${targetMarket} culture marketing`,
              { type: "fast", numResults: 2, contents: { highlights: true } } as never,
            );
            const top = (r as { results?: Array<{ title?: string; url?: string }> }).results?.[0];
            if (top?.url) scene.trendReceipt = `${top.title ?? "source"} — ${top.url}`;
          } catch {
            /* a missing receipt must never sink the analysis */
          }
        }),
    );

    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
