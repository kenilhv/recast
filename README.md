# ReCast — one ad, every market

**Live demo:** https://recast-kenil-s-projects4.vercel.app
*Paste any YouTube ad URL and watch it get rebuilt for Japan.*

Built in the 60-minute sprint at **Moonlighting with Gemini + Exa** (Build Club × Google
DeepMind, WorkOS SF, Aug 17 2026).

---

## The problem

Taking an ad campaign into a new country means **remaking it, not translating it.**
The jokes, cultural references, on-screen text, products — even which side of the road
a delivery van drives on — don't travel. Agencies charge **$10k–$100k per market** and
take **weeks**. Dubbing tools don't solve this: they change the language but keep the
culture. So most brands either ship awkward translated ads that fall flat, or never
expand at all.

## What ReCast does

Paste a YouTube URL of an ad. ReCast returns a **scene-by-scene transcreation plan** —
every cultural element that won't travel, flagged with a decision and a live citation —
plus a **culturally adapted voiceover, spoken**, and **regenerated scenes dispatched to
a GPU render farm.**

Real output from the demo ad (a US delivery-service commercial):

| Scene | Decision | What it caught |
|---|---|---|
| Van driving through city | **REGEN** | Left-hand-drive van on the *right* side of the road — Japan drives on the left. Receipt: article on right-hand-drive Kei trucks |
| App UI close-up | **RETEXT** | English "BIG SALE −30%" banners → Japanese, with a receipt on English-menu CTR in Japan |
| Package delivery | **RETEXT** | English "SMART TV" packaging label; receipt on English-language labelling in Japan |
| Apartment exterior | **KEEP** | Generic architecture — travels fine (receipt comparing JP apartment types) |

The ad had **no voiceover** — so ReCast wrote one and spoke it in polite retail
Japanese: 「超お得な大セール！今なら30％オフ！スピーディーにご自宅までお届けします！」

## How it works

```
YouTube URL
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 1 · UNDERSTAND — Gemini 3.6 Flash                           │
│    Watches the ad at 5fps (ad editors hide meaning in       │
│    half-second cuts). One structured-output call returns    │
│    the "creative bill of materials": scenes, timestamps,    │
│    spoken lines, on-screen text, products, cultural flags,  │
│    and a KEEP / REVOICE / RETEXT / REGEN decision each.     │
└─────────────────────────────────────────────────────────────┘
    │
    ├──────────────────────────┬─────────────────────────────┐
    ▼                          ▼                             ▼
┌───────────────────┐  ┌────────────────────┐  ┌────────────────────────┐
│ 2 · GROUND — Exa  │  │ 3 · PULSE — Apify  │  │ 4 · VOICE — Gemini     │
│ Fast search per   │  │ Google Search       │  │ Transcreates (NOT      │
│ cultural flag →   │  │ scraper, jp locale │  │ translates) the script │
│ every decision    │  │ → what the target  │  │ → native TTS speaks    │
│ carries a live    │  │ market sees RIGHT  │  │ it in polite retail    │
│ citation          │  │ NOW                │  │ Japanese               │
└───────────────────┘  └────────────────────┘  └────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 5 · RENDER — GMI Cloud inference engine                     │
│    REGEN scenes dispatch to LTX-2 with culturally corrected │
│    prompts (e.g. "van driving on the LEFT, right-hand       │
│    drive, Japanese shop signs"). Queue + poll API.          │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
Side-by-side studio: original vs. localized, with the
transcreation plan and its receipts underneath.
```

### Why the receipts matter

"Translation" tools guess. ReCast **cites**. Every cultural decision links to a live
source found at analysis time — a Japanese ad-industry article, a piece on drive-thru
history in Japan, a guide to English text in Japanese advertising. That's the difference
between dubbing and transcreation, and it's the part a $100k agency actually charges for.

## Sponsor integrations (all live, all load-bearing)

| Sponsor | Role | Where |
|---|---|---|
| **Gemini** (Google DeepMind) | Video understanding at 5fps · structured decomposition · script transcreation · native TTS voiceover | `src/lib/gemini.ts`, `src/lib/tts.ts` |
| **Exa** | Fast search + highlights → a live citation on every flagged scene | `src/lib/exa.ts`, wired in `src/app/api/analyze/route.ts` |
| **Apify** | Google Search scraper (jp locale) → live market pulse strip | `src/lib/apify.ts`, `src/app/api/trends/route.ts` |
| **GMI Cloud** | LTX-2 text-to-video render farm for REGEN scenes (submit + poll) | `src/lib/gmi.ts` |

## Running locally

```bash
npm install
cp .env.example .env.local   # GEMINI_API_KEY, EXA_API_KEY, APIFY_TOKEN, GMI_API_KEY
npm run dev                  # → localhost:3000
```

`POST /api/analyze` `{ videoUrl, targetMarket }` — full pipeline, returns the annotated
bill of materials. `POST /api/dub` `{ lines, culturalNotes, targetMarket }` — returns a
spoken WAV. `POST /api/trends` — live market pulse.

## Built during the sprint vs. prebuilt

Per event rules (judges assess the delta): the **UI shell and empty client stubs** were
prebuilt before the event. **Everything that works was built during the sprint**: the
Gemini video decomposition, the Exa receipt enrichment, the Apify trends integration,
the transcreation + TTS dub pipeline, the GMI render dispatch, and the production
deployment. Commit history tells the story — see the `SPRINT:` commits.

## Honest status & what's next

- GMI renders were **queued but not completed** during the event window (event-night
  GPU congestion) — request IDs are real and poll-able; completed videos drop into the
  side-by-side automatically.
- Next: Mosaic's editing agent (via their Motion MCP) as the assembly layer — *ReCast
  plans, Mosaic edits, GMI renders* — plus Exa People Search to ship each localized
  campaign with local creator partners, and per-market font/typography handling for
  RETEXT scenes.

## Team

Built at Build Club's Moonlighting hack night. Stack: Next.js 15 · TypeScript ·
Tailwind v4 · Gemini 3.6 · Exa · Apify · GMI Cloud · Vercel.
