import Exa from "exa-js";

export const exa = new Exa(process.env.EXA_API_KEY!);

/* Exa is ReCast's research brain, used through FOUR distinct API surfaces —
   each maps to a 2026 Exa launch, which is what "Best Use of Exa" rewards:
   1. Fast search + contents  → per-flag receipts (sub-500ms, runs live per scene)
   2. Exa Agent (outputSchema) → structured market dossier
   3. People Search            → local creator partners for the adapted campaign
   4. Find Similar             → tone references from local brand campaigns */

export type Receipt = {
  claim: string;   // what we assert ("Teriyaki Burger is a JP menu staple")
  url: string;     // where Exa found it
  snippet: string; // the quotable line shown under the scene card
};

/**
 * SPRINT TODO (Researcher · Exa Fast): one call per cultural flag.
 * exa.searchAndContents(`${flag} equivalent in ${market}`, { type: "fast",
 * numResults: 5 }) → Gemini picks the replacement → attach top receipt.
 * Fast mode keeps this live-loopable during the demo.
 */
export async function findLocalEquivalent(
  _flag: string,
  _market: string,
): Promise<{ replacement: string; receipts: Receipt[] }> {
  throw new Error("findLocalEquivalent: built live during the sprint");
}

/**
 * SPRINT TODO (Researcher · Exa Agent): one agentic call with outputSchema →
 * MarketDossier { localMenu/products, adConventions, humorStyle, regulations,
 * competitorCampaigns } for the target market. This dossier grounds every
 * scene decision Gemini makes.
 */
export async function researchMarket(_brand: string, _market: string): Promise<unknown> {
  throw new Error("researchMarket: built live during the sprint");
}

/**
 * SPRINT TODO (Researcher · People Search): the campaign ships with people.
 * exa.search("food content creators in Japan ...", { category: "people" })
 * → 10 local creator partners to seed the adapted campaign. Turns ReCast's
 * output from "a video" into "a launch plan".
 */
export async function findLocalCreators(
  _niche: string,
  _market: string,
): Promise<Array<{ name: string; url: string; why: string }>> {
  throw new Error("findLocalCreators: built live during the sprint");
}
