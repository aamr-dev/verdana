import logo from "../assets/logos/verdana-logo-color.svg";
import { PhasePill } from "../components/PhasePill";
import { PHASES } from "../game/story";

interface Props {
  canResume: boolean;
  onStart: () => void;
  onResume: () => void;
  onOpen: (page: "checklist" | "contacts") => void;
}

export function Title({ canResume, onStart, onResume, onOpen }: Props) {
  return (
    <main className="screen">
      <img className="logo" src={logo} alt="Verdana" />
      <section className="title-hero">
        <div className="title-hero__sun" aria-hidden="true" />
        <span className="t-label muted">A blackout survival game</span>
        <h1 className="t-display">stay rooted</h1>
        <p className="t-lead">When the lights go out, we stay rooted.</p>
        <p className="t-body muted">
          One day at the farm, one power cut, three phases. Make your choices, learn the right reflexes. Around 10
          minutes.
        </p>
        <div className="row">
          {PHASES.map((p) => (
            <PhasePill key={p} phase={p} />
          ))}
        </div>
      </section>
      <div className="stack">
        {canResume && (
          <button className="btn btn--primary btn--block" onClick={onResume}>
            Continue my game
          </button>
        )}
        <button className={`btn btn--block ${canResume ? "btn--ghost" : "btn--primary"}`} onClick={onStart}>
          {canResume ? "Start a new game" : "Start the game"}
        </button>
        <div className="row">
          <button className="btn btn--ghost btn--small" onClick={() => onOpen("checklist")}>
            Checklist
          </button>
          <button className="btn btn--ghost btn--small" onClick={() => onOpen("contacts")}>
            Useful contacts
          </button>
        </div>
      </div>
    </main>
  );
}
