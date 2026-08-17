import { NextResponse } from "next/server";

// SPRINT TODO (Renderer): { analysis } → regenerateScene (Veo, fire EARLY) + dubLine
// (ElevenLabs) per decision → ffmpeg assembly → { localizedSrc }
export async function POST() {
  return NextResponse.json(
    { ok: false, todo: "Wire Veo + ElevenLabs + ffmpeg assembly here during the sprint" },
    { status: 501 },
  );
}
