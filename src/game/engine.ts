import { FIRST_SCENE, PHASES, SCENES, STORY } from "./story";
import { END, type Action, type GameState, type Phase, type PhaseScore, type Scene } from "./types";

/** Best possible points per phase (sum of each scene's best choice). */
export function maxScores(): Record<Phase, number> {
  const max: Record<Phase, number> = { prepare: 0, respond: 0, recover: 0 };
  for (const scene of STORY) {
    max[scene.phase] += Math.max(...scene.choices.map((c) => c.points));
  }
  return max;
}

function emptyScores(): Record<Phase, PhaseScore> {
  const max = maxScores();
  return Object.fromEntries(
    PHASES.map((p) => [p, { points: 0, max: max[p] }]),
  ) as Record<Phase, PhaseScore>;
}

export function initialState(): GameState {
  return {
    screen: "title",
    role: null,
    sceneId: FIRST_SCENE,
    pickedId: null,
    scores: emptyScores(),
    history: [],
    returnTo: "title",
  };
}

export function currentScene(state: GameState): Scene {
  return SCENES[state.sceneId] ?? SCENES[FIRST_SCENE];
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "start":
      return { ...initialState(), screen: "role" };

    case "pickRole":
      return { ...state, role: action.role, screen: "phase", sceneId: FIRST_SCENE, pickedId: null };

    case "choose": {
      if (state.screen !== "scene" || state.pickedId) return state;
      const scene = currentScene(state);
      const choice = scene.choices.find((c) => c.id === action.choiceId);
      if (!choice) return state;
      const prev = state.scores[scene.phase];
      return {
        ...state,
        pickedId: choice.id,
        scores: { ...state.scores, [scene.phase]: { ...prev, points: prev.points + choice.points } },
        history: [...state.history, { sceneId: scene.id, choiceId: choice.id }],
      };
    }

    case "continue": {
      if (state.screen === "phase") return { ...state, screen: "scene" };
      if (state.screen === "blackout") return { ...state, screen: "phase" };
      if (state.screen !== "scene" || !state.pickedId) return state;

      const scene = currentScene(state);
      const choice = scene.choices.find((c) => c.id === state.pickedId);
      const nextId = choice?.next ?? scene.next;
      if (nextId === END) return { ...state, screen: "results", pickedId: null };

      const next = SCENES[nextId];
      if (!next) return { ...state, screen: "results", pickedId: null };
      let screen: GameState["screen"] = "scene";
      if (next.phase !== scene.phase) screen = next.phase === "respond" ? "blackout" : "phase";
      return { ...state, screen, sceneId: next.id, pickedId: null };
    }

    case "open":
      return {
        ...state,
        screen: action.page,
        returnTo: state.screen === "checklist" || state.screen === "contacts" ? state.returnTo : state.screen,
      };

    case "back":
      return { ...state, screen: state.returnTo };

    case "restart":
      return initialState();
  }
}

/** Blackout theme while the power is out: the RESPOND phase and its cut. */
export function themeFor(state: GameState): "daylight" | "blackout" {
  const inStory = state.screen === "scene" || state.screen === "phase" || state.screen === "blackout";
  return inStory && currentScene(state).phase === "respond" ? "blackout" : "daylight";
}

export function percent(score: PhaseScore): number {
  return score.max === 0 ? 0 : Math.round((score.points / score.max) * 100);
}

export function totalPercent(scores: Record<Phase, PhaseScore>): number {
  const points = PHASES.reduce((n, p) => n + scores[p].points, 0);
  const max = PHASES.reduce((n, p) => n + scores[p].max, 0);
  return max === 0 ? 0 : Math.round((points / max) * 100);
}

export function rank(total: number): { title: string; text: string } {
  if (total >= 80)
    return {
      title: "deeply rooted",
      text: "You kept calm, kept safe and looked after the people around you. That's what staying rooted means.",
    };
  if (total >= 50)
    return {
      title: "taking root",
      text: "You have good reflexes. Have a look at the checklist, and you'll be ready for anything.",
    };
  return {
    title: "a young sprout",
    text: "Everyone starts somewhere. Read the checklist, play again, and your roots will grow.",
  };
}

const STORAGE_KEY = "verdana-stay-rooted-v1";

export function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const saved = JSON.parse(raw) as GameState;
    if (!saved || !SCENES[saved.sceneId] || !saved.scores) return initialState();
    // Refresh max values in case the story changed.
    const max = maxScores();
    for (const p of PHASES) saved.scores[p] = { points: saved.scores[p]?.points ?? 0, max: max[p] };
    return saved;
  } catch {
    return initialState();
  }
}

export function saveState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: the game still works, just without resume */
  }
}
