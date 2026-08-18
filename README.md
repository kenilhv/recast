# ReCast

**One ad, every market.** ReCast rebuilds a video ad for a new market: Gemini decomposes it
scene-by-scene into a creative bill of materials, Exa + Apify ground every decision in the
target market's *live* trends and local equivalents, ElevenLabs re-voices, Veo regenerates
the scenes that can't travel, and ffmpeg assembles the localized cut — side by side with the
original. Agency-grade transcreation ($10k–$100k per market, weeks) in minutes.

Differentiator vs. "dubbing tools": **live trend grounding** — every KEEP/REVOICE/RETEXT/REGEN
decision carries a receipt from what's trending in the target market right now.

## Run

```bash
npm install
cp .env.example .env.local   # fill keys from the event WhatsApp credit codes
npm run dev
```

Requires `ffmpeg` on PATH for final assembly.

## Prebuilt vs. built live (judges assess the delta — this is the ledger)

**Prebuilt (this scaffold):** studio UI + design system, side-by-side player, scene-card
components, the Zod analysis schema, typed client stubs for Gemini/Veo, Exa, Apify,
ElevenLabs. No product logic — both decks render placeholders.

**Built live 6:35–7:30:**
1. Analyst — Gemini video → Analysis JSON (`lib/gemini.ts`, `api/analyze`)
2. Researcher — Apify trend scrape + Exa local equivalents → decisions get receipts (`api/trends`)
3. Renderer — Veo scene regen (fire in the FIRST 15 min — renders take minutes) +
   ElevenLabs dub + ffmpeg assembly (`api/render`)
4. Side-by-side payoff with the bill of materials populated

## Sprint plan (60 min)

| Min | Milestone |
|---|---|
| 0–10 | Keys in; pick 20–30s source ad; `analyzeAd` returns scenes; **fire Veo jobs** |
| 10–30 | Trend scrape + equivalents merge into scene decisions; dub lines render |
| 30–45 | Assembly: kept scenes + regenerated scenes + new VO → localized cut |
| 45–52 | Full run-through; side-by-side plays in sync |
| 52–60 | Record 1-min Loom (side-by-side IS the Loom), submit with categories |

## Sponsor categories to select
**Exa — load-bearing, four API surfaces** (this is the Best Use of Exa play): Fast
search+contents for per-flag receipts, Exa Agent (outputSchema) for the market dossier,
People Search for local creator partners, Find Similar for tone references.
**Apify — one irreplaceable job:** live platform trend data (TikTok/YouTube trending in
the target market — the firehose Exa's index doesn't carry). One scraper, deeply used.
**ElevenLabs** (voice clone + multilingual dub) · **GMI Cloud** (video-gen founder story —
SCALE program). Gemini/Veo is the headline integration (no prize category, but it's
DeepMind's night). **Skip Vapi — don't force it** (criteria: quality > quantity).

## Demo script beats
Play US ad → "now push it to Japan" → bill of materials streams in, decisions + trend
receipts → Veo scene appears (Big Mac shot becomes Teriyaki Burger shot) → **play both,
in sync** → close: "Weeks and $80k, or the time it took me to say this sentence."
