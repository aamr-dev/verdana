import { useEffect, useReducer } from "react";
import mark from "./assets/logos/verdana-mark-color.svg";
import { BlackoutTransition } from "./components/BlackoutTransition";
import { currentScene, loadState, reducer, saveState, themeFor } from "./game/engine";
import { STORY } from "./game/story";
import { END } from "./game/types";
import { Checklist } from "./screens/Checklist";
import { Contacts } from "./screens/Contacts";
import { PhaseCard } from "./screens/PhaseCard";
import { Play } from "./screens/Play";
import { Results } from "./screens/Results";
import { RolePick } from "./screens/RolePick";
import { Title } from "./screens/Title";

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const theme = themeFor(state);
  const scene = currentScene(state);

  useEffect(() => saveState(state), [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "blackout" ? "#171A2B" : "#FBF6EC");
  }, [theme]);

  const open = (page: "checklist" | "contacts") => dispatch({ type: "open", page });

  let content: JSX.Element;
  switch (state.screen) {
    case "title":
      content = (
<Title onStart={() => dispatch({ type: "start" })} onOpen={open} />
      );
      break;
    case "role":
      content = <RolePick onPick={(role) => dispatch({ type: "pickRole", role })} />;
      break;
    case "phase":
      content = <PhaseCard phase={scene.phase} onContinue={() => dispatch({ type: "continue" })} />;
      break;
    case "blackout":
      content = <BlackoutTransition onContinue={() => dispatch({ type: "continue" })} />;
      break;
    case "scene":
      content = (
        <Play
          scene={scene}
          role={state.role}
          pickedId={state.pickedId}
          isLast={scene.next === END || scene.id === STORY[STORY.length - 1].id}
          onChoose={(choiceId) => dispatch({ type: "choose", choiceId })}
          onContinue={() => dispatch({ type: "continue" })}
        />
      );
      break;
    case "results":
      content = <Results scores={state.scores} onOpen={open} onRestart={() => dispatch({ type: "restart" })} />;
      break;
    case "checklist":
      content = <Checklist onBack={() => dispatch({ type: "back" })} />;
      break;
    case "contacts":
      content = <Contacts onBack={() => dispatch({ type: "back" })} />;
      break;
  }

  const showTopbar = state.screen !== "title" && state.screen !== "blackout";

  return (
    <div className="app">
      {showTopbar && (
        <header className="topbar no-print">
          <img className="topbar__mark" src={mark} alt="Verdana" />
          {state.screen !== "checklist" && state.screen !== "contacts" && (
            <button className="btn btn--ghost btn--small" onClick={() => open("checklist")}>
              Checklist
            </button>
          )}
        </header>
      )}
      {content}
    </div>
  );
}
