export type Phase = "prepare" | "respond" | "recover";

export type Role = "grower" | "lab" | "shop";

export type Outcome = "good" | "ok" | "risky";

export type IconName =
  | "flashlight"
  | "radio"
  | "phone"
  | "assembly"
  | "plug"
  | "thermometer"
  | "firstaid"
  | "users"
  | "water"
  | "fuel"
  | "care"
  | "power"
  | "sprout"
  | "chat";

/** "end" closes the story and opens the results. */
export type SceneId = string;
export const END = "end";

export interface Choice {
  id: string;
  label: string;
  outcome: Outcome;
  /** Kind, calm feedback shown after the choice. */
  feedback: string;
  /** Preparedness points (0–3). */
  points: number;
  /** Overrides the scene's `next`. */
  next?: SceneId;
  /** Marks a real danger (electricity, fire, CO): shown with the alert colour. */
  danger?: boolean;
}

export interface Scene {
  id: SceneId;
  phase: Phase;
  icon: IconName;
  /** Short context line, e.g. "Monday, 8:40 · Floor 6". */
  kicker: string;
  title: string;
  text: string;
  /** Replaces `text` for a given role. */
  roleText?: Partial<Record<Role, string>>;
  choices: Choice[];
  next: SceneId;
}

export type Screen =
  | "title"
  | "role"
  | "phase"
  | "blackout"
  | "scene"
  | "results"
  | "checklist"
  | "contacts";

export interface PhaseScore {
  points: number;
  max: number;
}

export interface GameState {
  screen: Screen;
  role: Role | null;
  sceneId: SceneId;
  /** Choice picked in the current scene; its feedback is on screen. */
  pickedId: string | null;
  scores: Record<Phase, PhaseScore>;
  history: { sceneId: SceneId; choiceId: string }[];
  /** Where the revision pages go back to. */
  returnTo: Screen;
  /** Game screen left when the player went back home; lets them resume. */
  paused: Screen | null;
  /** Per-game seed that shuffles the order of the answers. */
  seed: number;
}

export type Action =
  | { type: "start"; seed?: number }
  | { type: "home" }
  | { type: "resume" }
  | { type: "pickRole"; role: Role }
  | { type: "choose"; choiceId: string }
  | { type: "continue" }
  | { type: "open"; page: "checklist" | "contacts" }
  | { type: "back" }
  | { type: "restart" };
