import { useRef, useState, type ReactNode } from "react";
import { back, go } from "../app/nav";
import { squarePhoto } from "../app/photo";
import { useStore } from "../app/store";
import { playersText, timeText, type Game } from "../core/library";
import { gameHash, type Section } from "../core/route";
import type { GameModule } from "../games/types";
import { ko } from "../ko";
import { Die, Empty, Logo, Popover, Sheet, Thumb, Tile } from "../ui/bits";
import { Icon, type IconName } from "../ui/Icon";
import { InfoEditor } from "../ui/InfoEditor";
import { Plays } from "../ui/Plays";

const RECENT = 5;

/** 게임 하나의 첫 화면: 그림과 소개, 할 수 있는 일, 최근 전적 */
export function GameHome({ game, module }: { game: Game; module: GameModule | null }) {
  const { records, sessions, customGames, write, toast } = useStore();
  const [editing, setEditing] = useState(false);
  const [photo, setPhoto] = useState(false);
  const t = ko.game;
  const mine = records.filter((record) => record.gameId === game.id);
  const resuming = sessions.some((one) => one.gameId === game.id);
  const open = (section: Section) => () => go(gameHash(game.id, section));

  const remove = async () => {
    const custom = customGames.find((one) => one.id === game.id);
    if (custom && (await write((db) => db.delete("customGames", custom.id)))) {
      back("#/");
      toast({ text: t.removed, action: { label: ko.common.undo, run: () => void write((db) => db.put("customGames", custom)) } });
    }
  };

  return (
    <main className="game">
      <header className="lobby-head">
        <div>
          <Tile icon="back" onClick={() => back("#/")}>{t.lobby}</Tile>
          <Logo height={64} />
        </div>
        <Popover className="tile" align="right" button={() => <><Icon name="dots" />{t.more}</>}>
          {(close) => (
            <div className="options">
              <button className="chip" onClick={() => { close(); setEditing(true); }}>{t.edit}</button>
              {game.custom && <button className="chip" onClick={() => void remove()}>{t.remove}</button>}
            </div>
          )}
        </Popover>
      </header>

      <section className="game-card">
        <div className="game-top">
          <div className="game-photo">
            <Thumb gameId={game.id} size={240} />
            <button aria-label={t.photo} onClick={() => setPhoto(true)}><Icon name="camera" /></button>
          </div>
          <div className="game-about">
            <h1>{game.name}</h1>
            {(game.description ?? game.note) && <p>{game.description ?? game.note}</p>}
            <dl>
              <Fact name={ko.filter.players}>{game.players ? playersText(game.players) : t.unknown}</Fact>
              <Fact name={ko.filter.time}>{game.time ? timeText(game.time) : t.unknown}</Fact>
              <Fact name={ko.filter.difficulty}>
                {game.difficulty ? <><Die value={game.difficulty} size={40} />{game.difficulty} {ko.filter.difficultyNames[game.difficulty - 1]}{game.difficultyEstimated && <small>{t.estimated}</small>}</> : t.unknown}
              </Fact>
              {game.genres.length > 0 && <Fact name={ko.filter.genres}>{game.genres.join(", ")}</Fact>}
            </dl>
          </div>
        </div>
        <nav className="game-actions">
          <Action icon="box" onClick={open("setup")}>{t.setup}</Action>
          {module ? <Action icon="play" main onClick={open("play")}>{resuming ? t.resume : t.start}</Action> : <Action icon="plus" main onClick={open("log")}>{t.log}</Action>}
          {game.rulebook && <a className="action" href={game.rulebook.url} target="_blank" rel="noreferrer"><Icon name="book" size={32} />{t.rulebook}</a>}
          <Action icon="ask" onClick={open("faq")}>{t.faq}</Action>
          <Action icon="list" onClick={open("records")}>{t.records}</Action>
        </nav>
      </section>

      <section className="recent">
        <h2>{t.recent}</h2>
        {mine.length ? <Plays records={mine.slice(0, RECENT)} /> : <Empty art="norec" width={250} title={t.noRecords} body={t.noRecordsBody} />}
      </section>
      {editing && <InfoEditor game={game} onClose={() => setEditing(false)} />}
      {photo && <PhotoSheet game={game} onClose={() => setPhoto(false)} />}
    </main>
  );
}

const Fact = ({ name, children }: { name: string; children: ReactNode }) => <div><dd>{children}</dd><dt>{name}</dt></div>;

const Action = ({ icon, main, onClick, children }: { icon: IconName; main?: boolean; onClick: () => void; children: ReactNode }) => (
  <button className={`action${main ? " main" : ""}`} onClick={onClick}><Icon name={icon} size={32} />{children}</button>
);

function PhotoSheet({ game, onClose }: { game: Game; onClose: () => void }) {
  const { photos, write, toast } = useStore();
  const input = useRef<HTMLInputElement>(null);
  const t = ko.game;
  const change = async (file: File | undefined) => {
    if (!file) return;
    let data: string;
    try {
      data = await squarePhoto(file);
    } catch {
      return toast({ text: t.photoFailed });
    }
    if (await write((db) => db.put("photos", { gameId: game.id, data, updatedAt: new Date().toISOString() }))) onClose();
  };
  const reset = async () => {
    if (await write((db) => db.delete("photos", game.id))) onClose();
  };
  return (
    <Sheet title={t.photoTitle} onClose={onClose}>
      <div className="photo-sheet"><Thumb gameId={game.id} size={320} /><p>{t.photoBody}</p></div>
      <footer className="sheet-foot">
        {photos.has(game.id) && <button className="button" onClick={() => void reset()}>{t.photoReset}</button>}
        <button className="button primary" onClick={() => input.current?.click()}><Icon name="camera" size={32} />{t.photoPick}</button>
        <input ref={input} type="file" accept="image/*" hidden aria-label={t.photoPick} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; void change(file); }} />
      </footer>
    </Sheet>
  );
}
