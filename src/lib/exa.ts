import Exa from "exa-js";

export const exa = new Exa(process.env.EXA_API_KEY!);

/**
 * SPRINT TODO (Researcher): for each cultural flag, find the local equivalent —
 * menu items, idioms, settings, celebrities — plus competitor campaigns in the
 * target market. Feeds the rationale + trendReceipt fields per scene.
 */
export async function findLocalEquivalents(_flags: string[], _market: string) {
  throw new Error("findLocalEquivalents: built live during the sprint");
}
