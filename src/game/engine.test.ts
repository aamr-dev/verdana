import { describe, expect, it } from "vitest";
import { initialState, maxScores, percent, reducer, shuffledChoices, themeFor, totalPercent } from "./engine";
import { FIRST_SCENE, PHASES, SCENES, STORY } from "./story";
import { END, type GameState } from "./types";

function bestChoiceId(state: GameState): string {
  const scene = SCENES[state.sceneId];
  return [...scene.choices].sort((a, b) => b.points - a.points)[0].id;
}

/** Plays a full game, always picking the best (or worst) answer. */
function playThrough(pick: "best" | "worst") {
  let s = reducer(initialState(), { type: "start" });
  s = reducer(s, { type: "pickRole", role: "grower" });
  const screens: string[] = [];
  const themes: string[] = [];
  let guard = 0;
  while (s.screen !== "results" && guard++ < 200) {
    screens.push(s.screen);
    themes.push(themeFor(s));
    if (s.screen === "scene") {
      const scene = SCENES[s.sceneId];
      const id =
        pick === "best"
          ? bestChoiceId(s)
          : [...scene.choices].sort((a, b) => a.points - b.points)[0].id;
      s = reducer(s, { type: "choose", choiceId: id });
    }
    s = reducer(s, { type: "continue" });
  }
  return { s, screens, themes };
}

describe("story integrity", () => {
  it("has unique scene ids", () => {
    expect(new Set(STORY.map((s) => s.id)).size).toBe(STORY.length);
  });

  it("points every next to an existing scene or the end", () => {
    for (const scene of STORY) {
      expect(scene.next === END || SCENES[scene.next], `${scene.id}.next`).toBeTruthy();
      for (const c of scene.choices) {
        if (c.next) expect(c.next === END || SCENES[c.next], `${scene.id}/${c.id}`).toBeTruthy();
      }
    }
  });

  it("reaches every scene from the first one", () => {
    const seen = new Set<string>();
    const queue = [FIRST_SCENE];
    while (queue.length) {
      const id = queue.shift()!;
      if (id === END || seen.has(id)) continue;
      seen.add(id);
      const scene = SCENES[id];
      queue.push(scene.next, ...scene.choices.flatMap((c) => (c.next ? [c.next] : [])));
    }
    expect([...seen].sort()).toEqual(STORY.map((s) => s.id).sort());
  });

  it("runs the phases in order: prepare, respond, recover", () => {
    const order = STORY.map((s) => s.phase).filter((p, i, a) => a[i - 1] !== p);
    expect(order).toEqual(PHASES);
  });

  it("gives every scene 2–4 choices with unique ids and at least one good answer", () => {
    for (const scene of STORY) {
      expect(scene.choices.length).toBeGreaterThanOrEqual(2);
      expect(scene.choices.length).toBeLessThanOrEqual(4);
      expect(new Set(scene.choices.map((c) => c.id)).size).toBe(scene.choices.length);
      expect(scene.choices.some((c) => c.outcome === "good")).toBe(true);
    }
  });

  it("keeps the calm tone: no exclamation marks in the story", () => {
    const text = JSON.stringify(STORY);
    expect(text).not.toContain("!");
  });
});

describe("answer order", () => {
  it("keeps the same answers, in a stable order for one game", () => {
    for (const scene of STORY) {
      const a = shuffledChoices(scene, 123);
      expect(a.map((c) => c.id).sort()).toEqual(scene.choices.map((c) => c.id).sort());
      expect(shuffledChoices(scene, 123)).toEqual(a);
    }
  });

  it("does not always put the best answer first", () => {
    for (const seed of [1, 99, 2024]) {
      const positions = STORY.map((scene) => {
        const best = Math.max(...scene.choices.map((c) => c.points));
        return shuffledChoices(scene, seed).findIndex((c) => c.points === best);
      });
      expect(new Set(positions).size).toBeGreaterThan(1);
      expect(positions.filter((p) => p === 0).length).toBeLessThan(STORY.length * 0.7);
    }
  });
});

describe("reducer", () => {
  it("starts on the title screen", () => {
    expect(initialState().screen).toBe("title");
  });

  it("goes title → role → phase card → scene", () => {
    let s = reducer(initialState(), { type: "start" });
    expect(s.screen).toBe("role");
    s = reducer(s, { type: "pickRole", role: "lab" });
    expect(s.screen).toBe("phase");
    expect(s.role).toBe("lab");
    s = reducer(s, { type: "continue" });
    expect(s.screen).toBe("scene");
    expect(s.sceneId).toBe(FIRST_SCENE);
  });

  it("scores a choice once and ignores a second pick", () => {
    let s = reducer(reducer(reducer(initialState(), { type: "start" }), { type: "pickRole", role: "shop" }), {
      type: "continue",
    });
    const id = bestChoiceId(s);
    s = reducer(s, { type: "choose", choiceId: id });
    const after = s.scores.prepare.points;
    expect(after).toBe(3);
    s = reducer(s, { type: "choose", choiceId: id });
    expect(s.scores.prepare.points).toBe(after);
    expect(s.history).toHaveLength(1);
  });

  it("does not continue a scene before a choice", () => {
    let s = reducer(reducer(reducer(initialState(), { type: "start" }), { type: "pickRole", role: "shop" }), {
      type: "continue",
    });
    const before = s;
    s = reducer(s, { type: "continue" });
    expect(s).toBe(before);
  });

  it("plays a perfect game to 100%", () => {
    const { s } = playThrough("best");
    expect(s.screen).toBe("results");
    const max = maxScores();
    for (const p of PHASES) expect(s.scores[p].points).toBe(max[p]);
    expect(totalPercent(s.scores)).toBe(100);
    expect(s.history).toHaveLength(STORY.length);
  });

  it("still reaches the results with the worst answers (no game over)", () => {
    const { s } = playThrough("worst");
    expect(s.screen).toBe("results");
    expect(totalPercent(s.scores)).toBeLessThan(50);
  });

  it("shows the blackout cut before RESPOND and switches themes daylight → blackout → daylight", () => {
    const { screens, themes } = playThrough("best");
    const cut = screens.indexOf("blackout");
    expect(cut).toBeGreaterThan(0);
    expect(themes[cut - 1]).toBe("daylight");
    expect(themes[cut]).toBe("blackout");
    expect(themes[themes.length - 1]).toBe("daylight");
    expect(screens.filter((x) => x === "phase")).toHaveLength(3);
  });

  it("opens revision pages in daylight and goes back where it came from", () => {
    const { s: end } = playThrough("best");
    let s = reducer(end, { type: "open", page: "checklist" });
    expect(s.screen).toBe("checklist");
    expect(themeFor(s)).toBe("daylight");
    s = reducer(s, { type: "open", page: "contacts" });
    s = reducer(s, { type: "back" });
    expect(s.screen).toBe("results");
  });

  it("goes home mid-game and resumes at the same place", () => {
    let s = reducer(reducer(initialState(), { type: "start", seed: 42 }), { type: "pickRole", role: "lab" });
    s = reducer(s, { type: "continue" });
    s = reducer(s, { type: "choose", choiceId: bestChoiceId(s) });
    const before = s;
    s = reducer(s, { type: "home" });
    expect(s.screen).toBe("title");
    expect(s.paused).toBe("scene");
    s = reducer(s, { type: "resume" });
    expect(s.screen).toBe("scene");
    expect(s.sceneId).toBe(before.sceneId);
    expect(s.pickedId).toBe(before.pickedId);
    expect(s.scores).toEqual(before.scores);
    expect(s.paused).toBeNull();
  });

  it("resumes the game when going home from the checklist opened mid-game", () => {
    let s = reducer(reducer(initialState(), { type: "start" }), { type: "pickRole", role: "lab" });
    s = reducer(s, { type: "continue" });
    s = reducer(s, { type: "open", page: "checklist" });
    s = reducer(s, { type: "home" });
    expect(s.paused).toBe("scene");
  });

  it("has nothing to resume after the results", () => {
    let { s } = playThrough("best");
    s = reducer(s, { type: "home" });
    expect(s.paused).toBeNull();
    expect(reducer(s, { type: "resume" }).screen).toBe("title");
  });

  it("starting a new game clears the paused one", () => {
    let s = reducer(reducer(initialState(), { type: "start" }), { type: "pickRole", role: "lab" });
    s = reducer(s, { type: "home" });
    s = reducer(s, { type: "start", seed: 7 });
    expect(s.paused).toBeNull();
    expect(s.history).toHaveLength(0);
  });

  it("computes percentages safely", () => {
    expect(percent({ points: 0, max: 0 })).toBe(0);
    expect(percent({ points: 6, max: 12 })).toBe(50);
  });
});
