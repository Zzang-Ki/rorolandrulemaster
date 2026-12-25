import { Component, useState, type ReactNode } from "react";
import { EMPTY_FILTER, type Filter } from "../core/filter";
import { parseRoute } from "../core/route";
import { ko } from "../ko";
import { GamePages } from "../pages/GamePages";
import { HomePage } from "../pages/HomePage";
import { RecordsPage } from "../pages/RecordsPage";
import { SettingsPage } from "../pages/SettingsPage";
import { back, useHash } from "./nav";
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
  const route = parseRoute(useHash());
  // 게임을 보고 돌아와도 고르던 조건과 보던 자리가 그대로 있게 여기서 들고 있는다
  const [filter, setFilter] = useState<Filter>(EMPTY_FILTER);
  const home = route.page === "home";
  return (
    <>
      <div className="layer" hidden={!home} inert={!home}>
        <HomePage filter={filter} onFilter={setFilter} />
      </div>
      {route.page === "game" && <GamePages key={route.gameId} route={route} />}
      {route.page === "records" && <RecordsPage onBack={() => back("#/")} />}
      {route.page === "settings" && <SettingsPage />}
    </>
  );
}

export function App() {
  return (
    <Guard>
      <StoreProvider>
        <Screens />
      </StoreProvider>
    </Guard>
  );
}
