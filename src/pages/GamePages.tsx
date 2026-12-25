import { useEffect, useState, type ReactNode } from "react";
import { back, go } from "../app/nav";
import { useStore } from "../app/store";
import { newId } from "../core/db";
import { bestText, playersText, timeText, type Game } from "../core/library";
import { daysSince } from "../core/recommend";
import { gameHash, type Route, type Section } from "../core/route";
import { loadGame } from "../games";
import type { GameModule, Source } from "../games/types";
import { ko } from "../ko";
import { Die, GENRE_LOOK, Page } from "../ui/bits";
import { FaqView } from "../ui/FaqView";
import { InfoEditor } from "../ui/InfoEditor";
import { PlayView } from "./PlayView";
import { RecordsPage } from "./RecordsPage";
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

  if (!game) {
    return <Page title={ko.game.missing} onBack={() => back("#/")}>{null}</Page>;
  }
  if (game.ready && !module) return <main className="message" aria-busy="true"><p>{ko.common.loading}</p></main>;
  return <GameLayers game={game} module={module} route={route} />;
}

/** 전용 화면(module)을 밖에서 넣을 수 있게 나눠 두었다. 테스트와 새 게임 확인에 쓴다. */
export function GameLayers({ game, module, route }: { game: Game; module: GameModule | null; route: GameRoute }) {
  const toMenu = () => back(gameHash(game.id));
  const layers: ReactNode[] = [];
  const faq = module && <FaqView items={module.faq} rulebook={module.rulebook} title={game.name} onBack={toMenu} />;
  const section: Section = module || !["setup", "play", "faq"].includes(route.section) ? route.section : "menu";

  if (section === "menu") layers.push(<Menu game={game} module={module} />);
  if (section === "setup") layers.push(<SetupView game={game} module={module!} onBack={toMenu} />);
  if (section === "play") layers.push(<PlayView game={game} module={module!} onBack={toMenu} />);
  if (section === "faq") layers.push(faq);
  if (section === "records") layers.push(<RecordsPage gameId={game.id} onBack={toMenu} />);
  if (route.faqOver && module) layers.push(faq);

  // 겹쳐 연 화면 아래의 화면도 지우지 않고 두어, 닫으면 하던 그대로 돌아온다
  return layers.map((layer, index) => (
    <div key={index === 0 ? section : `over-${index}`} className="layer" inert={index < layers.length - 1}>{layer}</div>
  ));
}

function sourceText(source: Source): string {
  const text = ko.game.sources[source.from];
  return source.from === "rulebook" && source.page && /^\d/.test(source.page) ? `${text} (${ko.game.page(source.page)})` : text;
}

function Menu({ game, module }: { game: Game; module: GameModule | null }) {
  const { records, sessions, lastPlayed, customGames, write, toast } = useStore();
  const [editing, setEditing] = useState(false);
  const t = ko.game;
  const session = sessions.find((one) => one.gameId === game.id);
  const mine = records.filter((record) => record.gameId === game.id);
  const last = lastPlayed.get(game.id);
  const playedToday = last !== undefined && daysSince(last, new Date()) === 0;
  const open = (section: Section) => go(gameHash(game.id, section));

  const markPlayed = async () => {
    const now = new Date().toISOString();
    const record = {
      id: newId(), gameId: game.id, gameName: game.name, kind: "played" as const, playedAt: now, updatedAt: now, players: [], options: [],
    };
    if (await write((db) => db.put("records", record))) {
      toast({ text: t.playedDone, action: { label: ko.common.undo, run: () => void write((db) => db.delete("records", record.id)) } });
    }
  };
  const remove = async () => {
    const custom = customGames.find((one) => one.id === game.id);
    if (!custom) return;
    if (await write((db) => db.delete("customGames", custom.id))) {
      back("#/");
      toast({ text: t.removed, action: { label: ko.common.undo, run: () => void write((db) => db.put("customGames", custom)) } });
    }
  };

  return (
    <Page title={game.name} onBack={() => back("#/")} actions={<button className="button" onClick={() => setEditing(true)}>{t.edit}</button>}>
      <div className="menu">
        <section className="menu-info" style={{ "--tint": GENRE_LOOK[game.genres[0]]?.color ?? "#EFE6D2" } as React.CSSProperties}>
          <dl>
            <div>
              <dt>{ko.filter.players}</dt>
              <dd>{playersText(game.players)}<small className={game.playersSource.from}>{sourceText(game.playersSource)}</small></dd>
            </div>
            <div>
              <dt>{ko.filter.time}</dt>
              <dd>{timeText(game.time)}<small className={game.timeSource.from}>{sourceText(game.timeSource)}</small></dd>
            </div>
            {game.bestPlayers.length > 0 && <div><dt>{t.best}</dt><dd>{bestText(game.bestPlayers)}</dd></div>}
            <div>
              <dt>{ko.filter.difficulty}</dt>
              <dd className="with-die"><Die value={game.difficulty} /> {game.difficulty ? ko.filter.difficultyNames[game.difficulty - 1] : ""}</dd>
            </div>
            {game.genres.length > 0 && <div><dt>{ko.filter.genres}</dt><dd>{game.genres.join(", ")}</dd></div>}
          </dl>
          {game.note && <p className="note">{game.note}</p>}
        </section>
        <section className={`menu-buttons${module ? " three" : ""}`}>
          {module ? (
            <>
              <button className="tile primary" onClick={() => open("play")}><span aria-hidden="true">🏁</span>{session ? t.resume : t.start}</button>
              <button className="tile" onClick={() => open("setup")}><span aria-hidden="true">🧺</span>{t.setup}</button>
              <button className="tile" onClick={() => open("faq")}><span aria-hidden="true">🙋</span>{t.faq}</button>
            </>
          ) : (
            <div className="not-ready">
              <h2>{t.notReady}</h2>
              <p>{t.notReadyBody}</p>
            </div>
          )}
          <button className="tile" onClick={() => open("records")}><span aria-hidden="true">🗒️</span>{t.records}<small>{mine.length ? `${mine.length}번` : ""}</small></button>
          {!module && (
            <button className="tile" disabled={playedToday} onClick={markPlayed}>
              <span aria-hidden="true">✅</span>{playedToday ? t.playedDone : t.playedToday}
            </button>
          )}
          {game.custom && <button className="button quiet" onClick={remove}>{t.remove}</button>}
        </section>
      </div>
      {editing && <InfoEditor game={game} onClose={() => setEditing(false)} />}
    </Page>
  );
}
