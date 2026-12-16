import { PHASE_INFO } from "../game/story";
import type { Phase } from "../game/types";

export function PhasePill({ phase, dim = false }: { phase: Phase; dim?: boolean }) {
  return (
    <span className={`pill pill--${phase}${dim ? " pill--dim" : ""}`}>{PHASE_INFO[phase].name}</span>
  );
}
