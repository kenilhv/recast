import { z } from "zod";

/* The creative bill of materials — one entry per scene of the source ad.
   This schema doubles as Gemini's responseSchema during the sprint. */
export const SceneSchema = z.object({
  start: z.string().describe("timestamp mm:ss"),
  end: z.string().describe("timestamp mm:ss"),
  description: z.string().describe("what happens in the shot"),
  spokenLines: z.array(z.string()),
  onScreenText: z.array(z.string()),
  productsShown: z.array(z.string()),
  culturalFlags: z
    .array(z.string())
    .describe("references that may not travel: idioms, humor, sports, gestures, settings"),
  decision: z.enum(["KEEP", "REVOICE", "RETEXT", "REGEN"]),
  rationale: z.string().describe("why this decision, in plain language"),
  trendReceipt: z
    .string()
    .optional()
    .describe("citation of the live local trend that informed the decision"),
});

export const AnalysisSchema = z.object({
  adTitle: z.string(),
  emotionalArc: z.string(),
  scenes: z.array(SceneSchema),
});

export type Scene = z.infer<typeof SceneSchema>;
export type Analysis = z.infer<typeof AnalysisSchema>;
