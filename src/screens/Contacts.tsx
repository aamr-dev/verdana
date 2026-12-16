import { Icon } from "../components/Icon";

const EMERGENCY = [
  { num: "112", label: "European emergency number", note: "Works from any phone, even without a SIM." },
  { num: "15", label: "SAMU", note: "Medical emergency." },
  { num: "18", label: "Pompiers", note: "Fire, gas, people trapped." },
  { num: "17", label: "Police", note: "Safety, public order." },
  { num: "114", label: "Emergency by SMS", note: "For people who can't speak or hear." },
];

const INTERNAL = ["My floor lead", "Site safety line", "HR / support line", "A colleague I check on"];

export function Contacts({ onBack }: { onBack: () => void }) {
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
        <h1 className="t-h1">useful contacts</h1>
        <p className="t-body muted">
          Save them in your phone and keep a paper copy in your kit. In a blackout, the network may be slow: call for
          what matters.
        </p>
      </div>

      <section className="card">
        <h2 className="t-h2 row">
          <Icon name="phone" /> emergency services
        </h2>
        <div>
          {EMERGENCY.map((c) => (
            <div key={c.num} className="contact">
              <div>
                <p className="t-body" style={{ fontWeight: 700 }}>
                  {c.label}
                </p>
                <p className="t-small muted">{c.note}</p>
              </div>
              <a className="contact__num" href={`tel:${c.num}`}>
                {c.num}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="card card--mint">
        <h2 className="t-h2 row">
          <Icon name="users" /> at Verdana
        </h2>
        <p className="t-small muted">Fill in your own numbers, or print this page and write them by hand.</p>
        <div>
          {INTERNAL.map((label) => (
            <div key={label} className="contact">
              <p className="t-body" style={{ fontWeight: 700 }}>
                {label}
              </p>
              <span className="contact__blank" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="t-h2 row">
          <Icon name="plug" /> power outage
        </h2>
        <p className="t-body">
          To report or follow a power cut, use the Enedis outage line printed on your electricity bill, or the Enedis
          app and website.
        </p>
      </section>
    </main>
  );
}
