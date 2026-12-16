import badge from "../assets/logos/stay-rooted-badge.svg";
import { percent, rank, totalPercent } from "../game/engine";
import { PHASES, PHASE_INFO } from "../game/story";
import type { Phase, PhaseScore } from "../game/types";

interface Props {
  scores: Record<Phase, PhaseScore>;
  onOpen: (page: "checklist" | "contacts") => void;
  onRestart: () => void;
}

export function Results({ scores, onOpen, onRestart }: Props) {
  const total = totalPercent(scores);
  const r = rank(total);

  return (
    <main className="screen">
      <section className="card card--mint">
        <span className="t-label muted">Your preparedness</span>
        <p className="t-display big-score">{total}%</p>
        <h1 className="t-h1">{r.title}</h1>
        <p className="t-body">{r.text}</p>
      </section>

      <section className="card" aria-label="Score by phase">
        {PHASES.map((p) => {
          const pc = percent(scores[p]);
          return (
            <div key={p} className="score-row">
              <span className="t-label">{PHASE_INFO[p].name}</span>
              <div className="meter" aria-hidden="true">
                <div className={`meter__fill meter__fill--${p}`} style={{ width: `${pc}%` }} />
              </div>
              <span className="t-small" aria-label={`${PHASE_INFO[p].name}: ${pc} percent`}>
                {pc}%
              </span>
            </div>
          );
        })}
      </section>

      <section className="stack" style={{ alignItems: "center", textAlign: "center" }}>
        <img className="badge" src={badge} alt="Stay Rooted: Prepare, Respond, Recover" />
        <p className="t-h2">When the lights go out, we stay rooted.</p>
      </section>

      <div className="stack">
        <button className="btn btn--primary btn--block" onClick={() => onOpen("checklist")}>
          Review the checklist
        </button>
        <button className="btn btn--ghost btn--block" onClick={() => onOpen("contacts")}>
          Useful contacts
        </button>
        <button className="btn btn--ghost btn--block" onClick={onRestart}>
          Play again
        </button>
      </div>
    </main>
  );
}
