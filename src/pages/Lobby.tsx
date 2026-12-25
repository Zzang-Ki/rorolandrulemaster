import { useState } from "react";
import { go } from "../app/nav";
import { useOffline } from "../app/offline";
import { useStore } from "../app/store";
import {
  activeConditions, applyFilter, EMPTY_FILTER, MANY, relaxHints, relaxPair, sortGames, SORTS, TIME_BANDS, unknownGames, type Filter, type Sort,
} from "../core/filter";
import { playersText, shortPlayers, shortTime, timeText, type Game } from "../core/library";
import { gameHash } from "../core/route";
import { DIFFICULTIES, GENRES } from "../games/types";
import { ko } from "../ko";
import { Chip, Die, difficultyText, Empty, Logo, Popover, Thumb, Tile } from "../ui/bits";
import { Icon } from "../ui/Icon";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);
const squeeze = (text: string) => text.replaceAll(" ", "").toLowerCase();

export function Lobby() {
  const { games, sessions, lastPlayed } = useStore();
  const { waiting } = useOffline();
  const [filter, setFilter] = useState<Filter>(EMPTY_FILTER);
  const [words, setWords] = useState("");
  const [open, setOpen] = useState(true);
  const [sort, setSort] = useState<Sort>("name");
  const t = ko.home;
  const named = words.trim() ? games.filter((game) => squeeze(game.name).includes(squeeze(words))) : games;
  const shown = sortGames(applyFilter(named, filter), sort, lastPlayed, filter.players);
  const active = activeConditions(filter).length;
  const resume = sessions[0];

  return (
    <main className="lobby">
      <header className="lobby-head">
        <h1><Logo height={80} /></h1>
        <div className="lobby-tools">
          {resume && (
            <button className="tile resume" onClick={() => go(gameHash(resume.gameId, "play"))}>
              <Icon name="play" /><span>{t.resume(resume.gameName)}</span>
            </button>
          )}
          <label className="search">
            <Icon name="search" size={26} />
            <input type="search" value={words} placeholder={t.search} aria-label={t.search} onChange={(event) => setWords(event.target.value)} />
          </label>
          <Tile icon="cog" dot={!!waiting} label={waiting ? t.settingsNew : undefined} onClick={() => go("#/settings")}>{t.settings}</Tile>
        </div>
      </header>

      <div className="lobby-bar">
        <h2 aria-live="polite">{active || words.trim() ? t.found : t.all} <span>{t.count(shown.length)}</span></h2>
        <div>
          <Popover
            className="plain" align="right"
            button={(on) => <>{t.sorts[sort]}<Icon name={on ? "up" : "down"} size={22} /></>}
          >
            {(close) => (
              <div className="options">
                {SORTS.map((one) => <Chip key={one} on={sort === one} onClick={() => { setSort(one); close(); }}>{t.sorts[one]}</Chip>)}
              </div>
            )}
          </Popover>
          <span className="divider" />
          <button className="plain strong" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name="tune" size={26} />{open ? t.fold : t.unfold}
            {!open && active > 0 && <b className="count">{active}</b>}
            <Icon name={open ? "up" : "down"} size={24} />
          </button>
        </div>
      </div>

      {open && <Filters games={named} filter={filter} onFilter={setFilter} />}

      <section className="shelf">
        {shown.length > 0 ? (
          <ul className="cards">{shown.map((game) => <li key={game.id}><GameCard game={game} /></li>)}</ul>
        ) : (
          <Nothing games={named} filter={filter} onFilter={setFilter} onClear={() => { setFilter(EMPTY_FILTER); setWords(""); }} />
        )}
        <Unknown games={unknownGames(named, filter)} />
      </section>
    </main>
  );
}

function Filters({ games, filter, onFilter }: { games: Game[]; filter: Filter; onFilter: (filter: Filter) => void }) {
  const t = ko.filter;
  const count = (next: Partial<Filter>) => applyFilter(games, { ...filter, ...next }).length;
  const time = TIME_BANDS.find((band) => band.id === filter.time);
  const levels = [...filter.difficulty].sort();
  const genres = GENRES.filter((genre) => filter.genres.includes(genre));
  const face = (on: boolean) => `drop${on ? " on" : ""}`;
  const chevron = (open: boolean) => <Icon name={open ? "up" : "down"} size={22} />;
  return (
    <section className="filters">
      <div className="filter-row">
        <h3 id="how-many">{t.howMany}</h3>
        <div className="segments" role="group" aria-labelledby="how-many">
          {Array.from({ length: MANY }, (_, i) => i + 1).map((n) => (
            <Chip key={n} on={filter.players === n} label={n === MANY ? `${ko.common.people(n)} 이상` : ko.common.people(n)} onClick={() => onFilter({ ...filter, players: filter.players === n ? null : n })}>
              {n === MANY ? t.many : n}
            </Chip>
          ))}
        </div>
      </div>
      <div className="filter-row">
        <h3>{t.which}</h3>
        <Popover className={face(!!time)} button={(open) => <>{time?.label ?? t.time}{chevron(open)}</>}>
          {(close) => (
            <div className="options two">
              {TIME_BANDS.map((band) => (
                <Option key={band.id} on={filter.time === band.id} count={count({ time: band.id })} onClick={() => { onFilter({ ...filter, time: filter.time === band.id ? null : band.id }); close(); }}>
                  {band.label}
                </Option>
              ))}
            </div>
          )}
        </Popover>
        <Popover
          className={face(levels.length > 0)} label={levels.length ? `${t.difficulty} ${levels.join(", ")}` : undefined}
          button={(open) => <>{t.difficulty}{levels.map((level) => <Die key={level} value={level} size={30} />)}{chevron(open)}</>}
        >
          {() => (
            <div className="options two">
              {DIFFICULTIES.map((level) => (
                <Option key={level} label={difficultyText(level)} on={filter.difficulty.includes(level)} count={count({ difficulty: [level] })} onClick={() => onFilter({ ...filter, difficulty: toggle(filter.difficulty, level) })}>
                  <Die value={level} size={34} />{t.difficultyNames[level - 1]}
                </Option>
              ))}
            </div>
          )}
        </Popover>
        <Popover className={face(genres.length > 0)} button={(open) => <>{genres.length ? t.more(genres[0], genres.length - 1) : t.genres}{chevron(open)}</>}>
          {() => (
            <div className="options two">
              {GENRES.map((genre) => (
                <Option key={genre} on={filter.genres.includes(genre)} count={count({ genres: [genre] })} onClick={() => onFilter({ ...filter, genres: toggle(filter.genres, genre) })}>{genre}</Option>
              ))}
            </div>
          )}
        </Popover>
        {activeConditions(filter).length > 0 && <button className="plain reset" onClick={() => onFilter(EMPTY_FILTER)}>{ko.home.reset}</button>}
      </div>
    </section>
  );
}

/** 고르면 몇 개가 나오는지 함께 보여 주는 칸 */
function Option({ on, count, label, onClick, children }: { on: boolean; count: number; label?: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Chip on={on} label={label} disabled={!on && count === 0} onClick={onClick}>
      <span className="option-name">{children}</span><small>{count}</small>
    </Chip>
  );
}

function GameCard({ game }: { game: Game }) {
  const players = shortPlayers(game.players);
  const time = shortTime(game.time);
  return (
    <button className="card" onClick={() => go(gameHash(game.id))}>
      <Thumb gameId={game.id} size={128} />
      <span className="card-text">
        <span className="card-name">{game.name}</span>
        <span className="card-genre">{game.genres.join(", ")}</span>
        <span className="card-facts">
          {players && <span className="pill" aria-label={playersText(game.players)}><Icon name="person" size={20} />{players}</span>}
          {time && <span className="pill" aria-label={timeText(game.time)}><Icon name="sand" size={20} />{time}</span>}
        </span>
      </span>
      {game.difficulty && <span className="level" aria-label={difficultyText(game.difficulty)}><Die value={game.difficulty} size={22} />{game.difficulty}</span>}
    </button>
  );
}

function Nothing({ games, filter, onFilter, onClear }: { games: Game[]; filter: Filter; onFilter: (filter: Filter) => void; onClear: () => void }) {
  const t = ko.home;
  const [hint] = relaxHints(games, filter);
  const pair = hint ? null : relaxPair(games, filter);
  const relax = ko.filter;
  return (
    <Empty art="nores" width={360} title={t.emptyTitle} body={hint ? t.emptyRelax : pair ? t.emptyPair : games.length ? undefined : t.emptySearch}>
      {hint && <button className="button primary" onClick={() => onFilter(hint.filter)}>{relax.relax[hint.label]}</button>}
      {pair && <button className="button primary" onClick={() => onFilter(pair.filter)}>{relax.relaxPair(relax[pair.pair[0]], relax[pair.pair[1]])}</button>}
      <button className="button" onClick={onClear}>{t.reset}</button>
    </Empty>
  );
}

function Unknown({ games }: { games: Game[] }) {
  if (!games.length) return null;
  return <p className="unknown">{ko.home.unknown(games.map((game) => game.name).join(", "))}</p>;
}
