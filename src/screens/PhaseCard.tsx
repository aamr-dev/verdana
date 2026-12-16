import { useEffect, useRef } from "react";
import { PHASES, PHASE_INFO } from "../game/story";
import type { Phase } from "../game/types";

export function PhaseCard({ phase, onContinue }: { phase: Phase; onContinue: () => void }) {
  const info = PHASE_INFO[phase];
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => btn.current?.focus({ preventScroll: true }), [phase]);

  return (
    <main className="screen">
      <section className={`phase-card phase-card--${phase}`} aria-labelledby="phase-title">
        <div className="phase-card__shape" aria-hidden="true" />
        <span className="t-label phase-card__step">
          Phase {PHASES.indexOf(phase) + 1} of 3 · {info.idea}
        </span>
        <h1 id="phase-title" className="t-display">
          {info.name.toLowerCase()}
        </h1>
        <p className="t-lead">{info.intro}</p>
        <p className="t-small">{info.tagline}</p>
        <button ref={btn} className="btn" onClick={onContinue}>
          Let's go
        </button>
      </section>
    </main>
  );
}
