import { useEffect, useRef, useState } from "react";

/** The cut: night screen, one second of silence, then the emergency lamp lights up. */
export function BlackoutTransition({ onContinue }: { onContinue: () => void }) {
  const [lit, setLit] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setLit(true), 1000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (lit) btn.current?.focus({ preventScroll: true });
  }, [lit]);

  return (
    <div className={`blackout${lit ? " is-lit" : ""}`} role="dialog" aria-modal="true" aria-label="Power cut">
      <div className="blackout__lamp" aria-hidden="true" />
      <div className="blackout__text stack">
        <p className="t-h1">the lights are out</p>
        <p className="t-lead">Stay where you are. Breathe. We're ready for this.</p>
      </div>
      <button ref={btn} className="btn btn--sun" onClick={onContinue} tabIndex={lit ? 0 : -1}>
        Switch on my flashlight
      </button>
    </div>
  );
}
