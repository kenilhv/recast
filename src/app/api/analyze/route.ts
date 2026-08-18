import { NextResponse } from "next/server";
import { analyzeAd } from "@/lib/gemini";

export const maxDuration = 120;

export async function POST(req: Request) {
  try {
    const { videoUrl, targetMarket = "Japan" } = await req.json();
    if (!videoUrl) {
      return NextResponse.json({ ok: false, error: "videoUrl required" }, { status: 400 });
    }
    const analysis = await analyzeAd(videoUrl, targetMarket);
    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
