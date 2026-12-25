import type { Difficulty, Genre } from "../games/types";
import { canPlay, longestTime, type Game } from "./library";

export const TIME_BANDS = [
  { id: "short", label: "30분 이하", from: 0, to: 30 },
  { id: "hour", label: "31~60분", from: 30, to: 60 },
  { id: "two", label: "61~120분", from: 60, to: 120 },
  { id: "long", label: "2시간 넘게", from: 120, to: Infinity },
] as const;
export type TimeBand = (typeof TIME_BANDS)[number]["id"];

export interface Filter {
  /** 8은 "8명"이다. 더 많은 인원은 9~12로 고른다. */
  players: number | null;
  /** can: 가능 인원 / best: 추천 인원 */
  playersBy: "can" | "best";
  difficulty: Difficulty[];
  time: TimeBand[];
  genres: Genre[];
}

export const EMPTY_FILTER: Filter = { players: null, playersBy: "can", difficulty: [], time: [], genres: [] };

export type Condition = "players" | "difficulty" | "time" | "genres";

const checks: Record<Condition, (game: Game, filter: Filter) => boolean> = {
  players: (game, { players, playersBy }) =>
    players === null || (canPlay(game, players) && (playersBy === "can" || game.bestPlayers.includes(players))),
  difficulty: (game, { difficulty }) =>
    !difficulty.length || (game.difficulty !== null && difficulty.includes(game.difficulty)),
  time: (game, { time, players }) => {
    if (!time.length) return true;
    const minutes = longestTime(game, players);
    if (minutes === null) return false;
    return TIME_BANDS.some((band) => time.includes(band.id) && minutes > band.from && minutes <= band.to);
  },
  genres: (game, { genres }) => !genres.length || genres.some((genre) => game.genres.includes(genre)),
};
const CONDITIONS = Object.keys(checks) as Condition[];

export function isOn(filter: Filter, condition: Condition): boolean {
  return condition === "players" ? filter.players !== null : filter[condition].length > 0;
}

export function activeConditions(filter: Filter): Condition[] {
  return CONDITIONS.filter((condition) => isOn(filter, condition));
}

export function clear(filter: Filter, condition: Condition): Filter {
  return { ...filter, [condition]: EMPTY_FILTER[condition] };
}

export function applyFilter(games: Game[], filter: Filter): Game[] {
  return games.filter((game) => CONDITIONS.every((condition) => checks[condition](game, filter)));
}

/** 정보가 비어 있어서 지금 조건으로는 맞는지 알 수 없는 게임 */
export function unknownGames(games: Game[], filter: Filter): Game[] {
  const missing = (game: Game, condition: Condition) =>
    (condition === "players" && game.players === null) ||
    (condition === "time" && game.time === null) ||
    (condition === "difficulty" && game.difficulty === null) ||
    (condition === "genres" && game.genres.length === 0);
  const on = activeConditions(filter);
  return games.filter(
    (game) => on.some((c) => missing(game, c)) && on.every((c) => missing(game, c) || checks[c](game, filter)),
  );
}

export interface Relax {
  label: "best-to-can" | Condition;
  filter: Filter;
  count: number;
}

/**
 * 맞는 게임이 없을 때 무엇을 풀면 되는지. 가장 많이 나오는 것부터.
 * 하나만 풀어서는 안 되면 relaxPair를 쓴다.
 */
export function relaxHints(games: Game[], filter: Filter): Relax[] {
  const hints: Relax[] = [];
  const add = (label: Relax["label"], next: Filter) => {
    const count = applyFilter(games, next).length;
    if (count > 0) hints.push({ label, filter: next, count });
  };
  if (filter.players !== null && filter.playersBy === "best") add("best-to-can", { ...filter, playersBy: "can" });
  for (const condition of activeConditions(filter)) add(condition, clear(filter, condition));
  return hints.sort((a, b) => b.count - a.count);
}

/** 하나만 풀어서는 게임이 안 나올 때: 함께 풀면 되는 조건 두 개 */
export function relaxPair(games: Game[], filter: Filter): { pair: [Condition, Condition]; filter: Filter; count: number } | null {
  const on = activeConditions(filter);
  let best: { pair: [Condition, Condition]; filter: Filter; count: number } | null = null;
  on.forEach((a, i) =>
    on.slice(i + 1).forEach((b) => {
      const next = clear(clear(filter, a), b);
      const count = applyFilter(games, next).length;
      if (count > 0 && (!best || count > best.count)) best = { pair: [a, b], filter: next, count };
    }),
  );
  return best;
}
