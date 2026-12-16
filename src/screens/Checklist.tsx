import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import { PhasePill } from "../components/PhasePill";
import { CHECKLIST, loadChecked, saveChecked } from "../game/checklist";
import { PHASE_INFO } from "../game/story";

export function Checklist({ onBack }: { onBack: () => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked);
  useEffect(() => saveChecked(checked), [checked]);

  const toggle = (key: string) => setChecked((c) => ({ ...c, [key]: !c[key] }));

  return (
    <main className="screen">
      <div className="row no-print" style={{ justifyContent: "space-between" }}>
        <button className="btn btn--ghost btn--small" onClick={onBack}>
          Back
        </button>
        <button className="btn btn--ghost btn--small" onClick={() => window.print()}>
          Print
        </button>
      </div>
      <div className="stack">
        <span className="t-label muted">Stay Rooted</span>
        <h1 className="t-h1">your blackout checklist</h1>
        <p className="t-body muted">
          <span className="no-print">Tick what's done here, your ticks stay on this device. Printed copies come out blank, to tick by hand.</span>
          <span className="print-only">Tick each line by hand once it's done.</span>
        </p>
      </div>

      {CHECKLIST.map((section) => (
        <section key={section.phase} className={`check-section check-section--${section.phase}`}>
          <div className="row">
            <PhasePill phase={section.phase} />
            <span className="t-small muted">{PHASE_INFO[section.phase].tagline}</span>
          </div>
          <h2 className="t-h2">
            <Icon name={section.icon} /> {PHASE_INFO[section.phase].idea.toLowerCase()}
          </h2>
          <ul className="check-list">
            {section.items.map((item) => {
              const key = `${section.phase}.${item.id}`;
              return (
                <li key={key}>
                  <label className="check-item">
                    <input type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)} />
                    <span className="t-body">
                      {item.danger && <span className="danger">Danger · </span>}
                      {item.text}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
