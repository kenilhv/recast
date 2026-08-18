/* Gemini native TTS — dub fallback (no ElevenLabs credits on our key).
   Model returns raw 24kHz 16-bit mono PCM as base64; we wrap it in a WAV
   header so <audio> can play it directly. */

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";
const TTS_MODEL = "gemini-3.1-flash-tts-preview";

function pcmToWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);              // PCM
  header.writeUInt16LE(1, 22);              // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28); // byte rate
  header.writeUInt16LE(2, 32);              // block align
  header.writeUInt16LE(16, 34);             // bits/sample
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

/** Speak text (any language — Japanese works) and return a playable WAV. */
export async function geminiTTS(text: string, voiceName = "Kore"): Promise<Buffer> {
  const res = await fetch(`${GEMINI_BASE}/models/${TTS_MODEL}:generateContent`, {
    method: "POST",
    headers: {
      "x-goog-api-key": process.env.GEMINI_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `Speak as an upbeat ad voiceover: ${text}` }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
      },
    }),
  });
  if (!res.ok) throw new Error(`Gemini TTS failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  const b64 = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!b64) throw new Error("Gemini TTS returned no audio");
  return pcmToWav(Buffer.from(b64, "base64"));
}
