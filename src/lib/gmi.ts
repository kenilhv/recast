/* GMI Cloud inference engine — ReCast's open-weights render farm.
   Division of labor: Gemini (via AI Studio) is the brain — it decides WHICH
   scenes regenerate and writes the generation prompts. GMI is the muscle —
   open video models render the long tail; Veo renders hero shots. The
   dispatcher in api/render races both and takes the first usable clip.

   ASK ROAN AT THE VENUE: which video model is live on the inference engine
   tonight + credit code. Endpoint/model id go straight in here. */

const GMI_BASE = process.env.GMI_API_BASE ?? "https://api.gmi.cloud/v1"; // confirm with Roan

/**
 * SPRINT TODO (Renderer): text/image→video on an open model (e.g. a Wan or
 * Hunyuan variant — whatever GMI serves tonight). Same contract as
 * regenerateScene() in gemini.ts so the dispatcher treats backends
 * interchangeably. Fire in the FIRST 15 minutes, same as Veo.
 */
export async function renderOnGMI(_prompt: string): Promise<{ videoPath: string }> {
  throw new Error("renderOnGMI: built live during the sprint (model id from Roan)");
}

export { GMI_BASE };
