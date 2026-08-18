import type { Analysis } from "@/lib/schema";

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";
const MODEL = "gemini-3.6-flash";

/* Gemini's OpenAPI-style responseSchema for the creative bill of materials.
   trendReceipt is intentionally absent — Exa adds receipts after analysis. */
const RESPONSE_SCHEMA = {
  type: "OBJECT",
  required: ["adTitle", "emotionalArc", "scenes"],
  properties: {
    adTitle: { type: "STRING" },
    emotionalArc: { type: "STRING" },
    scenes: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        required: ["start", "end", "description", "spokenLines", "onScreenText",
                   "productsShown", "culturalFlags", "decision", "rationale"],
        properties: {
          start: { type: "STRING", description: "mm:ss" },
          end: { type: "STRING", description: "mm:ss" },
          description: { type: "STRING" },
          spokenLines: { type: "ARRAY", items: { type: "STRING" } },
          onScreenText: { type: "ARRAY", items: { type: "STRING" } },
          productsShown: { type: "ARRAY", items: { type: "STRING" } },
          culturalFlags: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "references that won't travel: idioms, humor, sports, gestures, settings, menu items",
          },
          decision: { type: "STRING", enum: ["KEEP", "REVOICE", "RETEXT", "REGEN"] },
          rationale: { type: "STRING" },
        },
      },
    },
  },
} as const;

async function generateContent(body: Record<string, unknown>) {
  const res = await fetch(`${GEMINI_BASE}/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: {
      "x-goog-api-key": process.env.GEMINI_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Gemini failed: ${res.status} ${await res.text()}`);
  return res.json();
}

/** Decompose an ad (YouTube URL) into the creative bill of materials.
    Samples at 5fps — ad editors hide meaning in half-second cuts. */
export async function analyzeAd(videoUrl: string, targetMarket = "Japan"): Promise<Analysis> {
  const prompt =
    `Decompose this ad into scenes for cultural transcreation into ${targetMarket}. ` +
    `For each scene flag every cultural reference that will NOT travel to ${targetMarket} ` +
    `(idioms, humor style, sports, celebrities, gestures, settings, market-specific products), ` +
    `then decide: KEEP (travels fine), REVOICE (dialogue must be transcreated), ` +
    `RETEXT (on-screen text must change), REGEN (the visual itself cannot travel and must be ` +
    `regenerated). Give a plain-language rationale per scene.`;

  const videoPart = {
    fileData: { fileUri: videoUrl },
    videoMetadata: { fps: 5 },
  };

  const makeBody = (part: Record<string, unknown>) => ({
    contents: [{ parts: [part, { text: prompt }] }],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  let data;
  try {
    data = await generateContent(makeBody(videoPart));
  } catch {
    // some key tiers reject videoMetadata on YouTube inputs — retry at default fps
    data = await generateContent(makeBody({ fileData: { fileUri: videoUrl } }));
  }
  return JSON.parse(data.candidates[0].content.parts[0].text) as Analysis;
}

/** Transcreate the script lines for a scene into the target market's language. */
export async function transcreateLines(
  lines: string[],
  culturalNotes: string[],
  targetMarket = "Japan",
): Promise<string[]> {
  const data = await generateContent({
    contents: [{
      parts: [{
        text:
          `Transcreate (culturally rewrite, NOT translate) these ad lines for ${targetMarket}. ` +
          `Cultural notes: ${culturalNotes.join("; ")}. Match politeness register and ad tone ` +
          `conventions. Keep each line speakable in the same duration as the original. ` +
          `Lines: ${JSON.stringify(lines)}`,
      }],
    }],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: "application/json",
      responseSchema: { type: "ARRAY", items: { type: "STRING" } },
    },
  });
  return JSON.parse(data.candidates[0].content.parts[0].text) as string[];
}
