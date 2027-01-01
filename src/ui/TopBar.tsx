import { useEffect, useRef, useState } from "react";
import { go } from "../app/nav";
import { useOffline } from "../app/offline";
import { useStore } from "../app/store";
import { findByName } from "../core/library";
import { gameHash, type Route } from "../core/route";
import { ko } from "../ko";
import { Logo, Thumb, Tile } from "./bits";
import { Icon, SCORING_ICON } from "./Icon";

const SHOWN = 6;

/**
 * 어느 화면에서든 맨 위에 있는 줄: 로고(홈으로), 가운데 게임 찾기, 하던 게임 이어하기, 랭킹, 설정.
 * 로비에서는 찾는 말이 목록을 바로 거르고, 다른 화면에서는 아래로 찾은 게임이 뜬다.
 */
export function TopBar({ route, words, onWords, onHome }: { route: Route; words: string; onWords: (words: string) => void; onHome: () => void }) {
  const { games, sessions } = useStore();
  const { waiting } = useOffline();
  const [quick, setQuick] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const t = ko.home;
  const home = route.page === "home";
  const typed = home ? words : quick;
  const found = home || !quick.trim() ? [] : findByName(games, quick);
  const resume = sessions.find((one) => !(route.page === "game" && route.gameId === one.gameId));

  const resumeScoring = games.find((one) => one.id === resume?.gameId)?.scoring ?? "live";

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => !box.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // 뒤로 가기로 화면이 바뀌어도 찾던 창은 닫는다
  const place = JSON.stringify(route);
  useEffect(() => {
    setQuick("");
    setOpen(false);
  }, [place]);

  const leave = () => {
    setQuick("");
    setOpen(false);
  };
  const pick = (gameId: string) => {
    leave();
    go(gameHash(gameId));
  };
  const showAll = () => {
    onWords(quick);
    leave();
    go("#/");
  };

  return (
    <header className="topbar">
      <button className="topbar-logo" aria-label={t.logo} onClick={() => { leave(); onHome(); }}><Logo height={74} /></button>
      <div className="finder" ref={box}>
        <form className="search" role="search" onSubmit={(event) => { event.preventDefault(); if (found.length === 1) pick(found[0].id); else if (!home && quick.trim()) showAll(); }}>
          <Icon name="search" size={26} />
          <input
            type="search" value={typed} placeholder={t.search} aria-label={t.search}
            onFocus={() => setOpen(true)}
            onChange={(event) => { setOpen(true); (home ? onWords : setQuick)(event.target.value); }}
            onKeyDown={(event) => { if (event.key === "Escape") (home ? onWords : setQuick)(""); }}
          />
          {typed && <button type="button" data-sound="off" aria-label={t.clearSearch} onClick={() => (home ? onWords : setQuick)("")}><Icon name="x" size={24} /></button>}
        </form>
        {open && !home && quick.trim() && (
          <div className="finder-panel">
            {found.slice(0, SHOWN).map((game) => (
              <button key={game.id} onClick={() => pick(game.id)}><Thumb gameId={game.id} size={56} />{game.name}</button>
            ))}
            {found.length > SHOWN && <button className="finder-all" onClick={showAll}>{t.showAll(found.length)}</button>}
            {!found.length && <p>{t.emptySearch}</p>}
          </div>
        )}
      </div>
      <div className="topbar-right">
        {resume && (
          <button className="tile resume" data-sound={resumeScoring === "live" ? "start" : "card"} onClick={() => go(gameHash(resume.gameId, "play"))}>
            <Icon name={SCORING_ICON[resumeScoring]} /><span>{t.resume(resume.gameName, resumeScoring)}</span>
          </button>
        )}
        <Tile icon="trophy" onClick={() => { leave(); go("#/ranking"); }}>{t.ranking}</Tile>
        <Tile icon="cog" dot={!!waiting} label={waiting ? t.settingsNew : undefined} onClick={() => { leave(); go("#/settings"); }}>{t.settings}</Tile>
      </div>
    </header>
  );
}
