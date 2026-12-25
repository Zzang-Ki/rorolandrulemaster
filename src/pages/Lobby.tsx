import { useLayoutEffect, useState, type RefObject } from "react";
import { go } from "../app/nav";
import { useStore } from "../app/store";
import {
  activeConditions, applyFilter, EMPTY_FILTER, MANY, relaxHints, relaxPair, sortGames, SORTS, TIME_BANDS, unknownGames, type Filter, type Sort,
} from "../core/filter";
import { findByName, playersText, shortPlayers, shortTime, timeText, type Game } from "../core/library";
import { gameHash } from "../core/route";
import { DIFFICULTIES, GENRES } from "../games/types";
import { ko } from "../ko";
import { Chip, Die, difficultyText, Empty, Picto, Popover, Thumb } from "../ui/bits";
import { Icon } from "../ui/Icon";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);
export function Lobby({ words, onWords, ref }: { words: string; onWords: (words: string) => void; ref: RefObject<HTMLElement | null> }) {
  const { games, lastPlayed } = useStore();
  const [filter, setFilter] = useState<Filter>(EMPTY_FILTER);
  const [sort, setSort] = useState<Sort>("name");
  const t = ko.home;
  const named = findByName(games, words);
  const shown = sortGames(applyFilter(named, filter), sort, lastPlayed, filter.players);

  // 조건이 바뀌면 바뀐 목록을 처음부터 보게 맨 위로 올린다
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [ref, filter, sort, words]);

  return (
    <main className="lobby" ref={ref}>
      <Filters games={named} filter={filter} onFilter={setFilter} />
      <div className="lobby-bar">
        <h2 aria-live="polite">{t.list} <span>{t.count(shown.length)}</span></h2>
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
      </div>
      <section className="shelf">
        {shown.length > 0 ? (
          <ul className="cards">{shown.map((game) => <li key={game.id}><GameCard game={game} /></li>)}</ul>
        ) : (
          <Nothing games={named} filter={filter} onFilter={setFilter} onClear={() => { setFilter(EMPTY_FILTER); onWords(""); }} />
        )}
        <Unknown games={unknownGames(named, filter)} />
      </section>
    </main>
  );
}

function Filters({ games, filter, onFilter }: { games: Game[]; filter: Filter; onFilter: (filter: Filter) => void }) {
  const t = ko.filter;
  const [open, setOpen] = useState(true);
  const active = activeConditions(filter).length;
  const count = (next: Partial<Filter>) => applyFilter(games, { ...filter, ...next }).length;
  const time = TIME_BANDS.find((band) => band.id === filter.time);
  const levels = [...filter.difficulty].sort();
  const genres = GENRES.filter((genre) => filter.genres.includes(genre));
  const face = (on: boolean) => `drop${on ? " on" : ""}`;
  const chevron = (on: boolean) => <Icon name={on ? "up" : "down"} size={22} />;
  const fold = (
    <button className="plain strong fold" aria-expanded={open} onClick={() => setOpen(!open)}>
      <Icon name="tune" size={26} />{open ? t.fold : t.unfold}
      {!open && active > 0 && <b className="count">{active}</b>}
      <Icon name={open ? "up" : "down"} size={24} />
    </button>
  );
  if (!open) return <section className="filters folded">{fold}</section>;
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
        {fold}
      </div>
      <div className="filter-row">
        <h3>{t.which}</h3>
        <Popover className={face(!!time)} button={(on) => <>{time?.label ?? t.time}{chevron(on)}</>}>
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
          button={(on) => <>{t.difficulty}{levels.map((level) => <Die key={level} value={level} size={34} />)}{chevron(on)}</>}
        >
          {() => (
            <div className="options two">
              {DIFFICULTIES.map((level) => (
                <Option key={level} label={difficultyText(level)} on={filter.difficulty.includes(level)} count={count({ difficulty: [level] })} onClick={() => onFilter({ ...filter, difficulty: toggle(filter.difficulty, level) })}>
                  <Die value={level} size={40} />{t.difficultyNames[level - 1]}
                </Option>
              ))}
            </div>
          )}
        </Popover>
        <Popover className={face(genres.length > 0)} button={(on) => <>{genres.length ? t.more(genres[0], genres.length - 1) : t.genres}{chevron(on)}</>}>
          {() => (
            <div className="options two">
              {GENRES.map((genre) => (
                <Option key={genre} on={filter.genres.includes(genre)} count={count({ genres: [genre] })} onClick={() => onFilter({ ...filter, genres: toggle(filter.genres, genre) })}>{genre}</Option>
              ))}
            </div>
          )}
        </Popover>
        <button className="plain reset" disabled={!active} onClick={() => onFilter(EMPTY_FILTER)}>{ko.home.reset}</button>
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
          {players && <span className="pill" aria-label={playersText(game.players)}><Picto name="people" size={26} />{players}</span>}
          {time && <span className="pill" aria-label={timeText(game.time)}><Picto name="sand" size={26} />{time}</span>}
        </span>
      </span>
      {game.difficulty && <span className="level" aria-label={difficultyText(game.difficulty)}><Die value={game.difficulty} size={27} />{game.difficulty}</span>}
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
