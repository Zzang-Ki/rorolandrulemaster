import type { ReactNode } from "react";
import { go, leaveTo } from "../app/nav";
import { useStore } from "../app/store";
import { playersText, timeText, type Game } from "../core/library";
import { pickRulebook } from "../core/rulebooks";
import { gameHash, type Section } from "../core/route";
import type { Sound } from "../core/sounds";
import type { GameModule } from "../games/types";
import { ko } from "../ko";
import { Die, Empty, Thumb, Tile } from "../ui/bits";
import { Icon, SCORING_ICON, type IconName } from "../ui/Icon";
import { Plays } from "../ui/Plays";

const RECENT = 5;

/** 게임 하나의 첫 화면: 그림과 소개, 할 수 있는 일, 최근 전적 */
export function GameHome({ game, module }: { game: Game; module: GameModule | null }) {
  const { records, sessions, rulebooks } = useStore();
  const t = ko.game;
  const mine = records.filter((record) => record.gameId === game.id);
  const { scoring } = game;
  const resuming = !!module && sessions.some((one) => one.gameId === game.id);
  const book = pickRulebook(game.id, rulebooks, game.rulebook);
  const open = (section: Section) => () => go(gameHash(game.id, section));

  return (
    <main className="game">
      <div className="game-up"><Tile icon="back" onClick={() => leaveTo("#/")}>{t.lobby}</Tile></div>

      <section className="game-card">
        <div className="game-top">
          <Thumb gameId={game.id} size={220} />
          <div className="game-about">
            <h1>{game.name}</h1>
            {(game.description ?? game.note) && <p>{game.description ?? game.note}</p>}
            <dl>
              <Fact name={ko.filter.players}>{game.players ? playersText(game.players) : t.unknown}</Fact>
              <Fact name={ko.filter.time}>{game.time ? timeText(game.time) : t.unknown}</Fact>
              <Fact name={ko.filter.difficulty}>
                {game.difficulty ? <><Die value={game.difficulty} size={44} />{game.difficulty} {ko.filter.difficultyNames[game.difficulty - 1]}{game.difficultyEstimated && <small>{t.estimated}</small>}</> : t.unknown}
              </Fact>
              {game.genres.length > 0 && <Fact name={ko.filter.genres}>{game.genres.join(", ")}</Fact>}
            </dl>
          </div>
        </div>
        <nav className="game-actions">
          <Action icon="box" onClick={open("setup")}>{t.setup}</Action>
          <Action icon={SCORING_ICON[scoring]} main sound={resuming && scoring === "live" ? "start" : undefined} onClick={open(module ? "play" : "log")}>{(resuming ? t.resume : t.enter)[scoring]}</Action>
          {book?.from === "device" && <Action icon="book" onClick={open("rulebook")}>{t.rulebook}</Action>}
          {book?.from === "link" && <a className="action" href={book.link.url} target="_blank" rel="noreferrer"><Icon name="book" size={32} />{book.link.lang === "ko" ? t.rulebook : t.rulebookEnglish}</a>}
          <Action icon="ask" onClick={open("faq")}>{t.faq}</Action>
          <Action icon="list" onClick={open("records")}>{t.records}</Action>
        </nav>
      </section>

      <section className="recent">
        <h2>{t.recent}</h2>
        {mine.length ? <Plays records={mine.slice(0, RECENT)} /> : <Empty art="norec" width={250} title={t.noRecords} body={t.noRecordsBody} />}
      </section>
    </main>
  );
}

const Fact = ({ name, children }: { name: string; children: ReactNode }) => <div><dt>{name}</dt><dd>{children}</dd></div>;

const Action = ({ icon, main, sound, onClick, children }: { icon: IconName; main?: boolean; sound?: Sound; onClick: () => void; children: ReactNode }) => (
  <button className={`action${main ? " main" : ""}`} data-sound={sound} onClick={onClick}><Icon name={icon} size={32} />{children}</button>
);
