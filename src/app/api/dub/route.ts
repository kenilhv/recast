import { transcreateLines } from "@/lib/gemini";
import { geminiTTS } from "@/lib/tts";

export const maxDuration = 60;

/* { lines, culturalNotes?, targetMarket? } → transcreated speech as WAV.
   Voice: Gemini native TTS (ElevenLabs credits unavailable on our key). */
export async function POST(req: Request) {
  try {
    const { lines, culturalNotes = [], targetMarket = "Japan" } = await req.json();
    const transcreated = await transcreateLines(lines, culturalNotes, targetMarket);
    const wav = await geminiTTS(transcreated.join(" "));
    return new Response(new Uint8Array(wav), {
      headers: {
        "Content-Type": "audio/wav",
        "X-Transcreated": encodeURIComponent(JSON.stringify(transcreated)),
      },
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
