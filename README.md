# Stay Rooted — blackout survival game

The survival-game app of **Verdana**'s internal blackout campaign, **STAY ROOTED**.
The player is a Verdana employee (grower, lab technician or shop advisor) and goes through one power cut in three phases:

| Phase | Colour | What you learn |
| --- | --- | --- |
| **Prepare** | `leaf` | Kit, contacts, roles, plan. |
| **Respond** | `sun` | Calm, safety, the right reflexes. |
| **Recover** | `lilac` | Restart in order, debrief, take care. |

Each choice gets calm, kind feedback and preparedness points. There is no game over. At the end, the player sees a score per phase, the STAY ROOTED badge, and two printable revision pages (checklist, useful contacts).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # engine + story integrity tests (Vitest)
npm run build    # type-check + production build in dist/
```

`dist/` is a static site (relative paths) that can be hosted anywhere: GitHub Pages, Netlify, Vercel or an intranet.

## Structure

```
src/
  game/
    types.ts         Scene, Choice, GameState, Action
    story.ts         the whole scenario as data (13 scenes)
    engine.ts        pure reducer, scores, theme, save/resume
    checklist.ts     revision checklist content
    engine.test.ts   tests
  components/        Icon (lucide, 1.75px stroke), PhasePill, Progress, BlackoutTransition
  screens/           Title, RolePick, PhaseCard, Play, Results, Checklist, Contacts
  styles/            tokens.css (design-system tokens), global.css (fonts, type styles)
  assets/            fonts (Fraunces Soft, Manrope) and logos from the design system
```

### Editing the story

Everything lives in `src/game/story.ts`. A scene has a `phase`, an `icon`, a `title` (lower case, per the art direction), a `text` with optional `roleText` per role, and 2 to 4 `choices`. Each choice has an `outcome` (`good` / `ok` / `risky`), `points` (0–3), `feedback`, and optionally `danger: true` for real dangers (electricity, fire, carbon monoxide), which shows the `alert` colour. `npm test` checks that every link is valid, every scene is reachable, and no exclamation mark crept in.

## Art direction

Built from the **Verdana design system** (claude.ai artifact *Verdana — direction artistique*):

- Starts in the **Daylight** theme and switches to **Blackout** at the cut (night screen, one second of silence, then the `sun` lamp lights up). Daylight returns for Recover.
- Big choice buttons (`radius-md`), one colour per phase, the same pictograms in all deliverables.
- Revision pages stay light and are print-friendly, readable in black and white.
- Tone: calm, clear, caring. No shouting, no exclamation marks.

Progress and checklist ticks are saved in `localStorage` on the player's device only.
