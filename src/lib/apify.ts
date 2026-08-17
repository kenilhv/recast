const APIFY_BASE = "https://api.apify.com/v2";

/**
 * Run an Apify Actor synchronously and return its dataset items.
 * SPRINT TODO (Researcher): TikTok/Instagram/YouTube trend scrapers for the
 * target market — what's trending in Japan RIGHT NOW is the differentiator
 * ("live trend grounding", the thing the past team didn't have).
 */
export async function runActor<T = unknown>(
  actorId: string,
  input: Record<string, unknown>,
): Promise<T[]> {
  const res = await fetch(
    `${APIFY_BASE}/acts/${actorId}/run-sync-get-dataset-items?token=${process.env.APIFY_TOKEN}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    },
  );
  if (!res.ok) throw new Error(`Apify ${actorId} failed: ${res.status} ${await res.text()}`);
  return res.json();
}
