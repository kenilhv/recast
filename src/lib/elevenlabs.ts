const ELEVEN_BASE = "https://api.elevenlabs.io/v1";

/**
 * SPRINT TODO (Renderer): dub the localized script per REVOICE scene.
 * POST /text-to-speech/{voiceId} with model_id "eleven_multilingual_v2"
 * (or their current flagship) → save MP3 to public/renders/ for assembly.
 */
export async function dubLine(text: string, voiceId = process.env.ELEVENLABS_VOICE_ID!) {
  const res = await fetch(`${ELEVEN_BASE}/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "xi-api-key": process.env.ELEVENLABS_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text, model_id: "eleven_multilingual_v2" }),
  });
  if (!res.ok) throw new Error(`ElevenLabs dub failed: ${res.status} ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}
