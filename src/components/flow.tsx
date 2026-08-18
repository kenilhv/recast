"use client";

import { useState } from "react";
import type { Analysis } from "@/lib/schema";
import { SceneCard, EmptyState } from "@/components/studio";

export function AnalyzeFlow() {
  const [videoUrl, setVideoUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [trends, setTrends] = useState<Array<{ title: string; url: string }>>([]);

  const run = async () => {
    setBusy(true);
    setError(null);
    setTrends([]);
    // Apify live market pulse — fires in parallel, lands when ready
    fetch("/api/trends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "McDonalds Japan campaign trending", market: "jp" }),
    })
      .then((r) => r.json())
      .then((d) => d.ok && setTrends(d.trends))
      .catch(() => {});
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl, targetMarket: "Japan" }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setAnalysis(data.analysis);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="flex gap-2">
        <input
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="YouTube URL of the source ad"
          className="min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3 py-2 text-sm outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
        />
        <button
          onClick={run}
          disabled={busy || !videoUrl}
          className="shrink-0 rounded-lg border border-[var(--accent)] px-4 py-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.1em] text-[var(--accent)] transition-colors hover:bg-[var(--accent-dim)] disabled:opacity-40"
        >
          {busy ? "ANALYZING…" : "RECAST → JP"}
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-[var(--regen)] p-2 text-xs text-[var(--regen)]">
          {error}
        </p>
      )}

      {busy && (
        <p className="animate-pulse font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
          Gemini is watching the ad at 5fps…
        </p>
      )}

      {trends.length > 0 && (
        <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-2">
          <p className="mb-1 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--accent)]">
            LIVE MARKET PULSE · APIFY (JP)
          </p>
          {trends.slice(0, 3).map((t, i) => (
            <a
              key={i}
              href={t.url}
              target="_blank"
              className="block truncate text-xs text-[var(--muted)] hover:text-[var(--text)]"
            >
              ▸ {t.title}
            </a>
          ))}
        </div>
      )}

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
        {analysis ? (
          <>
            <p className="text-xs text-[var(--muted)]">
              <span className="text-[var(--text)]">{analysis.adTitle}</span> —{" "}
              {analysis.emotionalArc}
            </p>
            {analysis.scenes.map((s, i) => (
              <SceneCard key={i} scene={s} />
            ))}
          </>
        ) : (
          !busy && (
            <EmptyState hint="Paste the source ad's YouTube URL above. Gemini decomposes it scene-by-scene; Exa receipts and renders follow." />
          )
        )}
      </div>
    </div>
  );
}
