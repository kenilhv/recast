import { NextResponse } from "next/server";

// SPRINT TODO (Analyst): { videoUrl, targetMarket } → analyzeAd(videoUrl) → Analysis JSON
export async function POST() {
  return NextResponse.json(
    { ok: false, todo: "Wire Gemini video decomposition here during the sprint" },
    { status: 501 },
  );
}
