import { useEffect, useState, type ReactNode } from "react";
import { go, leaveTo } from "../app/nav";
import { useStore } from "../app/store";
import type { Game } from "../core/library";
import { gameHash, type Route } from "../core/route";
import { loadGame } from "../games";
import type { GameModule } from "../games/types";
import { ko } from "../ko";
import { Empty, Page } from "../ui/bits";
import { FaqView } from "../ui/FaqView";
import { Icon } from "../ui/Icon";
import { GameHome } from "./GameHome";
import { LogView } from "./LogView";
import { PlayView } from "./PlayView";
import { RecordsPage } from "./RecordsPage";
import { RulebookView } from "./RulebookView";
import { SetupView } from "./SetupView";

type GameRoute = Extract<Route, { page: "game" }>;

export function GamePages({ route }: { route: GameRoute }) {
  const { games } = useStore();
  const game = games.find((one) => one.id === route.gameId);
  const [module, setModule] = useState<GameModule | null>(null);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    let left = false;
    loadGame(route.gameId).then((loaded) => !left && setModule(loaded), setError);
    return () => void (left = true);
  }, [route.gameId]);
  if (error) throw error;

  if (!game) return <div className="layer"><Page title={ko.game.missing} onBack={() => leaveTo("#/")}>{null}</Page></div>;
  if (game.ready && !module) return <main className="layer message" aria-busy="true"><p>{ko.common.loading}</p></main>;
  return <GameLayers game={game} module={module} route={route} />;
}

/** 전용 화면(module)을 밖에서 넣을 수 있게 나눠 두었다. 테스트와 새 게임 확인에 쓴다. */
export function GameLayers({ game, module, route }: { game: Game; module: GameModule | null; route: GameRoute }) {
  const toMenu = () => leaveTo(gameHash(game.id));
  const { section } = route;
  const faq = module?.faq ? <FaqView items={module.faq} rulebook={module.rulebook} title={game.name} onBack={toMenu} /> : <Soon game={game} ready={!!module} section="faq" onBack={toMenu} />;
  const layers: ReactNode[] = [];

  if (section === "menu" || (section === "play" && !module)) layers.push(<GameHome game={game} module={module} />);
  else if (section === "setup") layers.push(module?.setup ? <SetupView game={game} module={module} onBack={toMenu} /> : <Soon game={game} ready={!!module} section="setup" onBack={toMenu} />);
  else if (section === "play") layers.push(<PlayView game={game} module={module!} onBack={toMenu} />);
  else if (section === "log") layers.push(<LogView key={route.recordId} game={game} recordId={route.recordId} onBack={toMenu} />);
  else if (section === "faq") layers.push(faq);
  else if (section === "rulebook") layers.push(<RulebookView game={game} onBack={toMenu} />);
  else layers.push(<RecordsPage game={game} onBack={toMenu} />);
  if (route.faqOver && module?.faq) layers.push(faq);

  // 겹쳐 연 화면 아래의 화면도 지우지 않고 두어, 닫으면 하던 그대로 돌아온다
  return layers.map((layer, index) => (
    <div key={index === 0 ? section : `over-${index}`} className="layer" inert={index < layers.length - 1}>{layer}</div>
  ));
}

/** 세팅과 FAQ를 아직 정리하지 않은 게임. ready면 점수판은 있다. */
function Soon({ game, ready, section, onBack }: { game: Game; ready: boolean; section: "setup" | "faq"; onBack: () => void }) {
  const t = ko.game;
  return (
    <Page title={game.name} sub={t[section]} onBack={onBack}>
      <Empty art="soon" width={520} title={t.soon[section]} body={t.soonBody}>
        {ready
          ? <button className="button primary" data-sound="card" onClick={() => go(gameHash(game.id, "play"))}><Icon name="play" size={32} />{t.start}</button>
          : <button className="button primary" data-sound="card" onClick={() => go(gameHash(game.id, "log"))}><Icon name="plus" size={32} />{t.log}</button>}
      </Empty>
    </Page>
  );
}
