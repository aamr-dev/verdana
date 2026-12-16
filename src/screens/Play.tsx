import { useEffect, useMemo, useRef } from "react";
import { TriangleAlert } from "lucide-react";
import { Icon } from "../components/Icon";
import { PhasePill } from "../components/PhasePill";
import { Progress } from "../components/Progress";
import { shuffledChoices } from "../game/engine";
import type { Outcome, Role, Scene } from "../game/types";

const OUTCOME_TITLE: Record<Outcome, string> = {
  good: "Well rooted",
  ok: "Almost there",
  risky: "Let's think again",
};

interface Props {
  scene: Scene;
  role: Role | null;
  pickedId: string | null;
  seed: number;
  isLast: boolean;
  onChoose: (id: string) => void;
  onContinue: () => void;
}

export function Play({ scene, role, pickedId, seed, isLast, onChoose, onContinue }: Props) {
  const picked = scene.choices.find((c) => c.id === pickedId) ?? null;
  const text = (role && scene.roleText?.[role]) || scene.text;
  const choices = useMemo(() => shuffledChoices(scene, seed), [scene, seed]);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [scene.id]);

  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [picked]);

  return (
    <main className={`screen scene--${scene.phase}`}>
      <div className="scene-head">
        <PhasePill phase={scene.phase} />
        <Progress sceneId={scene.id} />
      </div>

      <section className="card">
        <div className="row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}>
          <div className="stack" style={{ gap: "var(--space-2)" }}>
            <span className="t-small muted">{scene.kicker}</span>
            <h1 ref={titleRef} tabIndex={-1} className="t-h1" style={{ outline: "none" }}>
              {scene.title}
            </h1>
          </div>
          <div className={`scene-icon scene-icon--${scene.phase}`}>
            <Icon name={scene.icon} size={28} />
          </div>
        </div>
        <p className="t-lead">{text}</p>
      </section>

      <div className="choices" role="group" aria-label="Your choice">
        {choices.map((c, i) => (
          <button
            key={c.id}
            className={`choice${picked && picked.id !== c.id ? " is-faded" : ""}${picked?.id === c.id ? " is-picked" : ""}`}
            disabled={!!picked}
            aria-pressed={picked?.id === c.id}
            onClick={() => onChoose(c.id)}
          >
            <span className="choice__key" aria-hidden="true">
              {String.fromCharCode(65 + i)}
            </span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {picked && (
        <div ref={feedbackRef} className={`feedback feedback--${picked.outcome}`} role="status" aria-live="polite">
          {picked.danger && (
            <span className="feedback__danger t-label">
              <TriangleAlert size={16} strokeWidth={1.75} aria-hidden="true" /> Real danger
            </span>
          )}
          <h2 className="t-h2">{OUTCOME_TITLE[picked.outcome]}</h2>
          <p className="t-body">{picked.feedback}</p>
          <button className={`btn${picked.outcome === "risky" ? " btn--primary" : ""}`} onClick={onContinue} autoFocus>
            {isLast ? "See my results" : "Continue"}
          </button>
        </div>
      )}
    </main>
  );
}
