import { ROLES } from "../game/story";
import type { Role } from "../game/types";

export function RolePick({ onPick }: { onPick: (role: Role) => void }) {
  return (
    <main className="screen">
      <div className="stack">
        <span className="t-label muted">Before we start</span>
        <h1 className="t-h1">where do you work?</h1>
        <p className="t-body muted">Your role changes a few moments of the story. Everything you learn applies to everyone.</p>
      </div>
      <div className="stack">
        {(Object.keys(ROLES) as Role[]).map((r) => (
          <button key={r} className="role-btn" onClick={() => onPick(r)}>
            <span className="t-lead">{ROLES[r].name}</span>
            <span className="t-small muted">{ROLES[r].where}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
