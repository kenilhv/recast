import { GoogleGenAI } from "@google/genai";
import type { Analysis } from "@/lib/schema";

export const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

/**
 * SPRINT TODO (Analyst): pass the ad video (file upload or YouTube URL part)
 * with responseSchema derived from AnalysisSchema → creative bill of materials.
 * Gemini video understanding returns timestamped scenes in one call.
 */
export async function analyzeAd(_videoUrl: string): Promise<Analysis> {
  throw new Error("analyzeAd: built live during the sprint");
}

/**
 * SPRINT TODO (Renderer): Veo via the Gemini API for REGEN scenes.
 * Fire these in the FIRST 15 minutes — generation takes minutes per clip.
 * Save outputs to public/renders/ for the right-hand deck.
 */
export async function regenerateScene(_prompt: string): Promise<{ videoPath: string }> {
  throw new Error("regenerateScene: built live during the sprint");
}
