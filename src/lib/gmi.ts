/* GMI Cloud inference engine — ReCast's open-weights render farm.
   Gemini (AI Studio) is the brain: decides WHICH scenes regenerate and writes
   the prompts. GMI is the muscle: Wan 2.7 renders them. Queue + poll API. */

const GMI_QUEUE = "https://console.gmicloud.ai/api/v1/ie/requestqueue/apikey/requests";

const headers = () => ({
  Authorization: `Bearer ${process.env.GMI_API_KEY}`,
  "Content-Type": "application/json",
});

/** Submit a text-to-video render. LTX-2 verified working on our key
    (wan2.7-t2v returns 403 on this tier — do not use). */
export async function submitRender(prompt: string, model = "LTX-2"): Promise<string> {
  const res = await fetch(GMI_QUEUE, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ model, payload: { prompt } }),
  });
  if (!res.ok) throw new Error(`GMI submit failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.request_id;
}

/** Poll until the render succeeds (or times out). Returns the video URL. */
export async function pollRender(
  requestId: string,
  { intervalMs = 5000, timeoutMs = 300000 } = {},
): Promise<{ videoUrl: string; thumbnailUrl?: string }> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const res = await fetch(`${GMI_QUEUE}/${requestId}`, { headers: headers() });
    if (!res.ok) throw new Error(`GMI poll failed: ${res.status} ${await res.text()}`);
    const data = await res.json();
    if (data.status === "success") {
      return {
        videoUrl: data.outcome.video_url,
        thumbnailUrl: data.outcome.thumbnail_image_url,
      };
    }
    if (data.status === "failed" || data.status === "error") {
      throw new Error(`GMI render failed: ${JSON.stringify(data)}`);
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  throw new Error(`GMI render timed out for ${requestId}`);
}

/** Fire-and-poll convenience for the dispatcher in api/render. */
export async function renderOnGMI(prompt: string) {
  const id = await submitRender(prompt);
  return pollRender(id);
}
