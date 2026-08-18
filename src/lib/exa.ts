import Exa from "exa-js";

export const exa = new Exa(process.env.EXA_API_KEY!);

/* Exa is ReCast's research brain, used through FOUR distinct surfaces:
   1. fast search + highlights   → per-flag receipts (~450ms, live-loopable)
   2. deep search + outputSchema → structured market dossier w/ field-level
                                   citations in output.grounding (free receipts!)
   3. category "people"          → local creator partners for the campaign
   4. maxAgeHours freshness      → "live trends" claim is literally true
   Patterns below follow Exa's own generated guide (exa-js@2.14, Aug 2026).
   NOTE: contents options nest inside `contents` on /search; category "people"
   does NOT support excludeDomains or date filters. */

export type Receipt = {
  claim: string;   // what we assert ("Teriyaki Burger is a JP menu staple")
  url: string;     // where Exa found it
  snippet: string; // the quotable highlight shown under the scene card
};

/**
 * SPRINT TODO (Researcher · fast): one call per cultural flag.
 *
 *   const r = await exa.search(`${flag} equivalent in ${market} culture`, {
 *     type: "fast",
 *     numResults: 5,
 *     contents: { highlights: true },
 *   });
 *   // receipts: r.results.map(x => ({ claim: flag, url: x.url,
 *   //   snippet: x.highlights?.[0] ?? x.title }))
 *   // Gemini then picks the replacement from the receipts.
 */
export async function findLocalEquivalent(
  _flag: string,
  _market: string,
): Promise<{ replacement: string; receipts: Receipt[] }> {
  throw new Error("findLocalEquivalent: built live during the sprint");
}

/**
 * SPRINT TODO (Researcher · deep + outputSchema): ONE call → market dossier.
 * Schema limits: nesting ≤ 2, total properties ≤ 10, no citation fields
 * (grounding comes back automatically in output.grounding).
 *
 *   const r = await exa.search(
 *     `${brand} advertising landscape in ${market}`, {
 *     type: "deep",
 *     systemPrompt:
 *       "Prefer official brand sites, ad-industry press, and recent sources. " +
 *       "Collapse duplicate reporting. Stay grounded.",
 *     outputSchema: {
 *       type: "object",
 *       required: ["localProducts", "adConventions", "humorStyle"],
 *       properties: {
 *         localProducts:  { type: "array", items: { type: "string" },
 *           description: "brand's market-specific products/menu items" },
 *         adConventions:  { type: "string",
 *           description: "how ads in this market differ in tone/format" },
 *         humorStyle:     { type: "string" },
 *         regulations:    { type: "string",
 *           description: "ad standards constraints, e.g. JARO" },
 *         competitorCampaigns: { type: "array", items: { type: "string" } },
 *       },
 *     },
 *     contents: { highlights: true },
 *   });
 *   // dossier: r.output.content — receipts: r.output.grounding
 */
export async function researchMarket(_brand: string, _market: string): Promise<unknown> {
  throw new Error("researchMarket: built live during the sprint");
}

/**
 * SPRINT TODO (Researcher · people): campaign ships with local creators.
 * Remember: category "people" rejects excludeDomains/date filters.
 *
 *   const r = await exa.search(
 *     `${niche} content creators in ${market}`, {
 *     type: "auto",
 *     category: "people",
 *     numResults: 10,
 *     contents: { highlights: true },
 *   });
 */
export async function findLocalCreators(
  _niche: string,
  _market: string,
): Promise<Array<{ name: string; url: string; why: string }>> {
  throw new Error("findLocalCreators: built live during the sprint");
}

/**
 * SPRINT TODO (Researcher · freshness): trend-adjacent lookups pass
 * contents.maxAgeHours: 24 so "grounded in live trends" is literally true —
 * cached pages older than a day get livecrawled.
 */
export const TREND_FRESHNESS = { highlights: true, maxAgeHours: 24 } as const;
