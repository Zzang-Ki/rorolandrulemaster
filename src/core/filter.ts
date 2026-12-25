import type { Difficulty, Genre } from "../games/types";
import { canPlay, longestTime, type Game } from "./library";

export const TIME_BANDS = [
  { id: "15", label: "15분 이하", from: 0, to: 15 },
  { id: "30", label: "30분 이하", from: 0, to: 30 },
  { id: "45", label: "45분 이하", from: 0, to: 45 },
  { id: "60", label: "1시간 이하", from: 0, to: 60 },
  { id: "120", label: "2시간 이하", from: 0, to: 120 },
  { id: "long", label: "2시간 넘게", from: 120, to: Infinity },
] as const;
export type TimeBand = (typeof TIME_BANDS)[number]["id"];

export interface Filter {
  /** 9(MANY)는 "9명 이상" */
  players: number | null;
  difficulty: Difficulty[];
  time: TimeBand | null;
  genres: Genre[];
}

export const MANY = 9;
export const EMPTY_FILTER: Filter = { players: null, difficulty: [], time: null, genres: [] };

export type Condition = "players" | "difficulty" | "time" | "genres";

const checks: Record<Condition, (game: Game, filter: Filter) => boolean> = {
  players: (game, { players }) => players === null || canPlay(game, players) || (players === MANY && (game.players?.min ?? 0) > MANY),
  difficulty: (game, { difficulty }) =>
    !difficulty.length || (game.difficulty !== null && difficulty.includes(game.difficulty)),
  time: (game, { time, players }) => {
    if (!time) return true;
    const minutes = longestTime(game, players);
    const band = TIME_BANDS.find((one) => one.id === time)!;
    return minutes !== null && minutes > band.from && minutes <= band.to;
  },
  genres: (game, { genres }) => !genres.length || genres.some((genre) => game.genres.includes(genre)),
};
const CONDITIONS = Object.keys(checks) as Condition[];

export function isOn(filter: Filter, condition: Condition): boolean {
  const value = filter[condition];
  return Array.isArray(value) ? value.length > 0 : value !== null;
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
  label: Condition;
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

export const SORTS = ["name", "recent", "easy", "short"] as const;
export type Sort = (typeof SORTS)[number];

/** games는 이미 가나다순이라, 값이 같으면 가나다순이 그대로 남는다 */
export function sortGames(games: Game[], sort: Sort, lastPlayed: Map<string, string>, players: number | null): Game[] {
  if (sort === "name") return games;
  const last = (game: Game) => lastPlayed.get(game.id) ?? "";
  const by: Record<Exclude<Sort, "name">, (a: Game, b: Game) => number> = {
    recent: (a, b) => last(b).localeCompare(last(a)),
    easy: (a, b) => (a.difficulty ?? 9) - (b.difficulty ?? 9),
    short: (a, b) => (longestTime(a, players) ?? 9999) - (longestTime(b, players) ?? 9999),
  };
  return [...games].sort(by[sort]);
}
