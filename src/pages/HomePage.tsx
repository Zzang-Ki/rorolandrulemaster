import { useState } from "react";
import { go } from "../app/nav";
import { useStore } from "../app/store";
import {
  activeConditions, applyFilter, EMPTY_FILTER, relaxHints, relaxPair, TIME_BANDS, unknownGames, type Filter,
} from "../core/filter";
import { bestText, playersText, timeText, type Game } from "../core/library";
import { recommend, type Pick } from "../core/recommend";
import { gameHash } from "../core/route";
import { GENRES, type Difficulty } from "../games/types";
import { ko } from "../ko";
import { Chip, Die, GENRE_LOOK, Sheet } from "../ui/bits";

const COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);

export function HomePage({ filter, onFilter }: { filter: Filter; onFilter: (filter: Filter) => void }) {
  const { games, sessions } = useStore();
  const [recommending, setRecommending] = useState(false);
  const shown = applyFilter(games, filter);

  return (
    <main className="home">
      <header className="home-head">
        <h1 className="home-logo">
          <img src="./logo.svg" alt={`${ko.app.name}, ${ko.app.tagline}`} />
        </h1>
        <nav className="home-nav">
          {sessions.slice(0, 2).map((session) => (
            <button key={session.id} className="button resume" onClick={() => go(gameHash(session.gameId, "play"))}>
              <small>{ko.home.resume}</small>
              {session.gameName}
            </button>
          ))}
          <button className="button" onClick={() => go("#/records")}>{ko.home.records}</button>
          <button className="button" onClick={() => go("#/settings")}>{ko.home.settings}</button>
        </nav>
      </header>
      <FilterPanel filter={filter} onFilter={onFilter} onRecommend={() => setRecommending(true)} />
      <section className="shelf" aria-label={ko.home.count(shown.length)}>
        <div className="shelf-head">
          <h2 aria-live="polite">{ko.home.count(shown.length)}</h2>
          {activeConditions(filter).length > 0 && (
            <button className="button small" onClick={() => onFilter(EMPTY_FILTER)}>{ko.home.reset}</button>
          )}
        </div>
        {shown.length > 0 ? (
          <ul className="cards">
            {shown.map((game) => (
              <li key={game.id}><GameCard game={game} players={filter.players} /></li>
            ))}
          </ul>
        ) : (
          <Nothing games={games} filter={filter} onFilter={onFilter} />
        )}
        <Unknown games={unknownGames(games, filter)} />
      </section>
      {recommending && <Recommend filter={filter} onFilter={onFilter} onClose={() => setRecommending(false)} />}
    </main>
  );
}

function FilterPanel({ filter, onFilter, onRecommend }: { filter: Filter; onFilter: (filter: Filter) => void; onRecommend: () => void }) {
  const t = ko.filter;
  return (
    <aside className="filters">
      <div className="filters-scroll">
        <fieldset>
          <legend>{t.players}</legend>
          <div className="switch">
            <Chip on={filter.playersBy === "can"} onClick={() => onFilter({ ...filter, playersBy: "can" })}>{t.can}</Chip>
            <Chip on={filter.playersBy === "best"} onClick={() => onFilter({ ...filter, playersBy: "best" })}>{t.best}</Chip>
          </div>
          <Counts value={filter.players} onChange={(players) => onFilter({ ...filter, players })} />
        </fieldset>
        <fieldset>
          <legend>{t.time}</legend>
          <div className="chips two">
            {TIME_BANDS.map((band) => (
              <Chip key={band.id} on={filter.time.includes(band.id)} onClick={() => onFilter({ ...filter, time: toggle(filter.time, band.id) })}>
                {band.label}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t.difficulty}</legend>
          <div className="chips five">
            {([1, 2, 3, 4, 5] as Difficulty[]).map((level) => (
              <Chip
                key={level}
                label={`${t.difficulty} ${level}, ${t.difficultyNames[level - 1]}`}
                on={filter.difficulty.includes(level)}
                onClick={() => onFilter({ ...filter, difficulty: toggle(filter.difficulty, level) })}
              >
                <Die value={level} size={36} />
              </Chip>
            ))}
          </div>
          <div className="scale" aria-hidden="true"><span>{t.difficultyNames[0]}</span><span>{t.difficultyNames[4]}</span></div>
        </fieldset>
        <fieldset>
          <legend>{t.genres}</legend>
          <div className="chips two">
            {GENRES.map((genre) => (
              <Chip key={genre} on={filter.genres.includes(genre)} onClick={() => onFilter({ ...filter, genres: toggle(filter.genres, genre) })}>
                <span aria-hidden="true">{GENRE_LOOK[genre].icon}</span> {genre}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>
      <button className="button primary big" onClick={onRecommend}>
        <span aria-hidden="true">🎲</span> {ko.home.recommend}
      </button>
    </aside>
  );
}

function Counts({ value, onChange }: { value: number | null; onChange: (value: number | null) => void }) {
  return (
    <div className="chips four">
      {COUNTS.map((count) => (
        <Chip key={count} label={ko.common.people(count)} on={value === count} onClick={() => onChange(value === count ? null : count)}>
          {count}
        </Chip>
      ))}
    </div>
  );
}

function GameCard({ game, players }: { game: Game; players: number | null }) {
  const look = GENRE_LOOK[game.genres[0]];
  const best = players !== null && game.bestPlayers.includes(players);
  return (
    <button
      className={`card${game.ready ? "" : " waiting"}`}
      style={{ "--tint": look?.color ?? "#EFE6D2" } as React.CSSProperties}
      onClick={() => go(gameHash(game.id))}
    >
      <span className="card-top">
        <span className="card-icon" aria-hidden="true">{look?.icon ?? "📦"}</span>
        <Die value={game.difficulty} />
      </span>
      <span className="card-name">{game.name}</span>
      <span className="card-facts">
        <span>{playersText(game.players)}</span>
        <span>{timeText(game.time)}</span>
      </span>
      <span className="card-tags">
        {best && <span className="tag best">{ko.filter.best}</span>}
        {game.expansionOf && <span className="tag">{ko.game.expansion}</span>}
        <span className={`tag ${game.ready ? "open" : "quiet"}`}>{game.ready ? ko.common.open : ko.common.ready}</span>
      </span>
    </button>
  );
}

function Nothing({ games, filter, onFilter }: { games: Game[]; filter: Filter; onFilter: (filter: Filter) => void }) {
  const hints = relaxHints(games, filter);
  const pair = hints.length ? null : relaxPair(games, filter);
  return (
    <div className="nothing">
      <h3>{ko.home.emptyTitle}</h3>
      <p>{ko.home.emptyRelax}</p>
      <div className="nothing-hints">
        {hints.map((hint) => (
          <button key={hint.label} className="button" onClick={() => onFilter(hint.filter)}>
            {ko.filter.relax[hint.label]} <b>{ko.home.count(hint.count)}</b>
          </button>
        ))}
        {pair && (
          <button className="button" onClick={() => onFilter(pair.filter)}>
            {ko.filter.relaxPair(ko.filter.names[pair.pair[0]], ko.filter.names[pair.pair[1]])} <b>{ko.home.count(pair.count)}</b>
          </button>
        )}
        {!hints.length && !pair && (
          <button className="button" onClick={() => onFilter(EMPTY_FILTER)}>{ko.home.emptyAll}</button>
        )}
      </div>
    </div>
  );
}

function Unknown({ games }: { games: Game[] }) {
  if (!games.length) return null;
  return <p className="unknown">{ko.home.unknown(games.map((game) => game.name).join(", "))}</p>;
}

function Recommend({ filter, onFilter, onClose }: { filter: Filter; onFilter: (filter: Filter) => void; onClose: () => void }) {
  const { games, lastPlayed } = useStore();
  const pick = (next: Filter) => recommend(games, next, lastPlayed, new Date(), Math.random);
  const [picks, setPicks] = useState<Pick[]>(() => (filter.players === null ? [] : pick(filter)));
  const t = ko.recommend;

  if (filter.players === null) {
    return (
      <Sheet title={t.howMany} onClose={onClose}>
        <Counts
          value={null}
          onChange={(players) => {
            const next = { ...filter, players };
            onFilter(next);
            setPicks(pick(next));
          }}
        />
      </Sheet>
    );
  }
  return (
    <Sheet title={t.title} onClose={onClose} wide>
      {picks.length ? (
        <ol className="picks">
          {picks.map(({ game, reasons }) => (
            <li key={game.id} className="pick" style={{ "--tint": GENRE_LOOK[game.genres[0]]?.color ?? "#EFE6D2" } as React.CSSProperties}>
              <span className="card-icon" aria-hidden="true">{GENRE_LOOK[game.genres[0]]?.icon ?? "📦"}</span>
              <h3>{game.name}</h3>
              <p className="pick-facts">
                {playersText(game.players)}
                {game.bestPlayers.length > 0 && ` (${ko.filter.best} ${bestText(game.bestPlayers)})`}
              </p>
              <ul>{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
              <button className="button primary" onClick={() => go(gameHash(game.id))}>{t.open}</button>
            </li>
          ))}
        </ol>
      ) : (
        <p className="sheet-note">{t.none}</p>
      )}
      {picks.length > 0 && <button className="button" onClick={() => setPicks(pick(filter))}>{t.again}</button>}
    </Sheet>
  );
}
