import { EmptyState, SideBySidePlayer } from "@/components/studio";

export default function Studio() {
  return (
    <main className="mx-auto flex h-screen max-w-[1440px] flex-col gap-4 p-5">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="text-xl font-semibold tracking-tight">
            re<span className="text-[var(--accent)]">cast</span>
          </h1>
          <p className="hidden text-xs text-[var(--muted)] sm:block">one ad, every market</p>
        </div>
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--muted)]">
          US → JAPAN · GEMINI × EXA × APIFY × ELEVENLABS × VEO
        </div>
      </header>

      {/* ── Studio: player left, bill of materials right ───────────── */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section className="panel flex min-h-0 flex-col gap-3 p-4">
          <header className="flex items-center justify-between">
            <h2 className="panel-title">Comparison deck</h2>
            <span className="badge-live">BUILT LIVE @ 6:35</span>
          </header>
          <SideBySidePlayer />
          <EmptyState hint="Drop a source ad (file or YouTube URL). Gemini decomposes it; Veo regenerates the swapped scenes; ElevenLabs re-voices; ffmpeg assembles the right-hand deck." />
        </section>

        <section className="panel flex min-h-0 flex-col gap-3 p-4">
          <header className="flex items-center justify-between">
            <h2 className="panel-title">Creative bill of materials</h2>
            <span className="badge-live">BUILT LIVE @ 6:35</span>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <EmptyState hint="Scene-by-scene analysis lands here: KEEP / REVOICE / RETEXT / REGEN decisions, cultural flags, and the live trend receipt (Apify: Japanese TikTok/YouTube; Exa: local equivalents, competitor campaigns) behind each call." />
          </div>
        </section>
      </div>
    </main>
  );
}
