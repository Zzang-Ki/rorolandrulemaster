import { Component, useRef, useState, type ReactNode } from "react";
import { parseRoute } from "../core/route";
import { ko } from "../ko";
import { GamePages } from "../pages/GamePages";
import { Lobby } from "../pages/Lobby";
import { RankingPage } from "../pages/RankingPage";
import { SettingsPage } from "../pages/SettingsPage";
import { TopBar } from "../ui/TopBar";
import { go, useHash } from "./nav";
import { useShelfSync } from "./shelf";
import { useStage } from "./stage";
import { StoreProvider } from "./store";

/** 화면 하나가 고장 나도 앱 전체가 하얗게 되지 않게 한다. */
class Guard extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main className="message">
        <p>{ko.error.screen}</p>
        <button
          className="button primary"
          onClick={() => {
            window.location.hash = "#/";
            window.location.reload();
          }}
        >
          {ko.error.reload}
        </button>
      </main>
    );
  }
}

function Screens() {
  useShelfSync();
  const route = parseRoute(useHash());
  const [words, setWords] = useState("");
  const lobby = useRef<HTMLElement>(null);
  const home = route.page === "home";
  const goHome = () => {
    setWords("");
    go("#/");
    // 로비가 다시 보인 다음이라야 맨 위로 올라간다
    setTimeout(() => lobby.current?.scrollTo?.(0, 0));
  };
  return (
    <>
      <TopBar route={route} words={words} onWords={setWords} onHome={goHome} />
      <div className="under">
        {/* 게임을 보고 돌아와도 고르던 조건과 보던 자리가 그대로 있게 로비는 늘 살려 둔다 */}
        <div className="layer" hidden={!home} inert={!home}>
          <Lobby ref={lobby} words={words} onWords={setWords} />
        </div>
        {route.page === "game" && <GamePages key={route.gameId} route={route} />}
        {route.page === "ranking" && <RankingPage />}
        {route.page === "settings" && <SettingsPage />}
      </div>
    </>
  );
}

export function App() {
  useStage();
  return (
    <div className="stage screen">
      <Guard>
        <StoreProvider>
          <Screens />
        </StoreProvider>
      </Guard>
    </div>
  );
}
