import { STORY } from "../game/story";
import type { Phase } from "../game/types";

/** One dot per scene, coloured by phase; the current one is wider. */
export function Progress({ sceneId }: { sceneId: string }) {
  const index = STORY.findIndex((s) => s.id === sceneId);
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={STORY.length}
      aria-valuenow={index + 1}
      aria-label={`Step ${index + 1} of ${STORY.length}`}
    >
      {STORY.map((s, i) => (
        <span
          key={s.id}
          className={`progress__dot progress__dot--${s.phase as Phase}${i < index ? " is-done" : ""}${
            i === index ? " is-current" : ""
          }`}
        />
      ))}
    </div>
  );
}
