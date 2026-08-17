"use client";

import { useRef } from "react";
import type { Scene } from "@/lib/schema";

/* Side-by-side player — the demo centerpiece. Play/pause is mirrored so
   original and localized versions stay in lockstep. */
export function SideBySidePlayer({
  originalSrc,
  localizedSrc,
}: {
  originalSrc?: string;
  localizedSrc?: string;
}) {
  const left = useRef<HTMLVideoElement>(null);
  const right = useRef<HTMLVideoElement>(null);

  const both = (fn: (v: HTMLVideoElement) => void) => {
    [left.current, right.current].forEach((v) => v && fn(v));
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <Deck label="ORIGINAL · US" src={originalSrc} vref={left} />
      <Deck label="RECAST · JAPAN" src={localizedSrc} vref={right} accent />
      <div className="col-span-2 flex justify-center gap-2">
        <button
          onClick={() => both((v) => void v.play())}
          className="rounded-full border border-[var(--accent)] px-5 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[var(--accent)] transition-colors hover:bg-[var(--accent-dim)]"
        >
          ▶ PLAY BOTH
        </button>
        <button
          onClick={() => both((v) => v.pause())}
          className="rounded-full border border-[var(--line)] px-5 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.12em] text-[var(--muted)]"
        >
          ⏸ PAUSE
        </button>
      </div>
    </div>
  );
}

function Deck({
  label,
  src,
  vref,
  accent = false,
}: {
  label: string;
  src?: string;
  vref: React.RefObject<HTMLVideoElement | null>;
  accent?: boolean;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption
        className={`font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] ${
          accent ? "text-[var(--accent)]" : "text-[var(--muted)]"
        }`}
      >
        {label}
      </figcaption>
      {src ? (
        <video ref={vref} src={src} controls className="aspect-video w-full rounded-lg bg-black" />
      ) : (
        <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-[var(--line)]">
          <span className="text-xs text-[var(--muted)]">awaiting render</span>
        </div>
      )}
    </figure>
  );
}

/* One row of the creative bill of materials, with its transcreation decision
   and the trend receipt that justifies it. */
export function SceneCard({ scene }: { scene: Scene }) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-3">
      <header className="flex items-center justify-between">
        <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--muted)]">
          {scene.start}–{scene.end}
        </span>
        <span
          className={`decision-${scene.decision} rounded-full border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em]`}
        >
          {scene.decision}
        </span>
      </header>
      <p className="text-sm leading-snug">{scene.description}</p>
      {scene.culturalFlags.length > 0 && (
        <p className="text-xs text-[var(--revoice)]">⚑ {scene.culturalFlags.join(" · ")}</p>
      )}
      {scene.rationale && (
        <p className="border-l-2 border-[var(--accent)] pl-2 text-xs leading-relaxed text-[var(--muted)]">
          {scene.rationale}
          {scene.trendReceipt && (
            <span className="mt-1 block text-[var(--accent)]">trend: {scene.trendReceipt}</span>
          )}
        </p>
      )}
    </article>
  );
}

export function EmptyState({ hint }: { hint: string }) {
  return (
    <div className="flex h-full min-h-24 items-center justify-center rounded-lg border border-dashed border-[var(--line)] p-4">
      <p className="max-w-xs text-center text-xs leading-relaxed text-[var(--muted)]">{hint}</p>
    </div>
  );
}
