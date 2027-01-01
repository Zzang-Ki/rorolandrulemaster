import type { GameInfo } from "../games/types";
import { placesOf } from "./log";
import type { PlayRecord } from "./session";

/** 개인전: 저마다 겨룬다 / 팀전: 편을 지어 겨룬다 / 협동전: 다 같이 이기거나 진다 */
export type Mode = "solo" | "team" | "coop";
export type RankingKind = "rate" | "wins" | Mode | "streak" | "plays" | "games";
/** 승률로 매기는 랭킹은 이만큼은 해야 순위에 오른다. 한 판 해서 이긴 사람이 100%로 1등이 되지 않게. */
export const MIN_PLAYS = 3;

type Rules = Pick<GameInfo, "id" | "result" | "teamsFrom">;

/** 랭킹에 쓰는 모양으로 읽은 한 판. mode가 없으면 승패를 세지 않는 판이다. */
interface Play {
  gameId: string;
  gameName: string;
  mode: Mode | null;
  names: string[];
  winners: string[];
}

function read(record: PlayRecord, game?: Rules): Play {
  const names = [...new Set(record.players.map((one) => one.name))];
  const places = placesOf(record);
  const won = [...new Set(places.filter((one) => one.tone === "win").map((one) => one.player.name))];
  const coop = record.log?.type === "coop";
  const team = game?.result === "team" || (game?.teamsFrom !== undefined && names.length >= game.teamsFrom);
  // 혼자 한 판과 날짜만 적은 옛 기록은 겨룬 것이 아니고, 진 사람만 적는 게임은 누가 이겼는지 모른다
  const counted = names.length > 1 && places.length > 0 && record.log?.type !== "loser";
  return {
    gameId: record.gameId,
    gameName: record.gameName,
    mode: !counted ? null : coop ? "coop" : team ? "team" : "solo",
    names,
    // 겨루는 게임에서 모두가 1등이면 아무도 이긴 것이 아니다
    winners: !coop && won.length === names.length ? [] : won,
  };
}

export interface Row {
  name: string;
  /** 순위를 정하는 값. 승률이면 0~1 */
  value: number;
  /** 아직 순위에 오르지 못했으면 null */
  rank: number | null;
  plays: number;
  wins: number;
}

/** 게임 하나에서 가장 많이 이긴 사람들 */
export interface GameKing {
  gameId: string;
  gameName: string;
  names: string[];
  wins: number;
  plays: number;
}

export interface Rankings {
  /** 순위가 있는 사람이 앞. 1등의 값이 0이면 아무도 순위에 오르지 않는다 */
  rows: Record<Exclude<RankingKind, "games">, Row[]>;
  games: GameKing[];
}

/** keys는 앞의 것부터 견준다. 모두 같으면 같은 등수. 값이 0뿐이면 등수를 매기지 않는다. */
function ranked(rows: (Omit<Row, "rank"> & { keys: number[]; ready: boolean })[]): Row[] {
  const compare = (a: number[], b: number[]) => b.map((key, i) => key - a[i]).find((gap) => gap !== 0) ?? 0;
  const sorted = [...rows].sort((a, b) => Number(b.ready) - Number(a.ready) || (a.ready ? compare(a.keys, b.keys) : b.plays - a.plays) || a.name.localeCompare(b.name, "ko"));
  const scored = sorted.some((one) => one.ready && one.value > 0);
  return sorted.map(({ keys, ready, ...row }) => ({
    ...row,
    rank: ready && scored ? 1 + sorted.filter((other) => other.ready && compare(other.keys, keys) < 0).length : null,
  }));
}

/** 3등까지를 같은 등수끼리 묶는다. 1등이 둘이면 다음은 3등이라 두 묶음, 1등이 셋이면 한 묶음이다. */
export function topThree(rows: Row[]): Row[][] {
  return [1, 2, 3].map((rank) => rows.filter((row) => row.rank === rank)).filter((group) => group.length > 0);
}

/** 저장된 기록만 보고 모든 랭킹을 매긴다. records는 최근 것이 앞이고, 사람은 이름으로 잇는다. */
export function rankingsOf(records: PlayRecord[], games: Rules[]): Rankings {
  const byId = new Map(games.map((game) => [game.id, game]));
  const plays = [...records].reverse().map((record) => read(record, byId.get(record.gameId)));
  const people = [...new Set(plays.flatMap((play) => play.names))];

  const tally = (modes: Mode[]) => people.flatMap((name) => {
    const mine = plays.filter((play) => play.mode && modes.includes(play.mode) && play.names.includes(name));
    return mine.length ? [{ name, plays: mine.length, wins: mine.filter((play) => play.winners.includes(name)).length, results: mine.map((play) => play.winners.includes(name)) }] : [];
  });
  // 승률이 같으면 더 많이 이긴 사람이 앞
  const byRate = (modes: Mode[]) => ranked(tally(modes).map(({ results: _, ...one }) => {
    const value = one.wins / one.plays;
    return { ...one, value, keys: [value, one.wins], ready: one.plays >= MIN_PLAYS };
  }));
  const versus = tally(["solo", "team"]);

  const wonBy = new Map<string, { gameName: string; plays: number; wins: Map<string, number> }>();
  for (const play of plays) {
    if (!play.mode || play.mode === "coop") continue;
    const game = wonBy.get(play.gameId) ?? { gameName: play.gameName, plays: 0, wins: new Map() };
    game.plays++;
    for (const name of play.winners) game.wins.set(name, (game.wins.get(name) ?? 0) + 1);
    wonBy.set(play.gameId, game);
  }

  return {
    rows: {
      rate: byRate(["solo", "team"]),
      solo: byRate(["solo"]),
      team: byRate(["team"]),
      coop: byRate(["coop"]),
      wins: ranked(versus.map(({ results: _, ...one }) => ({ ...one, value: one.wins, keys: [one.wins], ready: true }))),
      streak: ranked(versus.map(({ results, ...one }) => {
        let [best, now] = [0, 0];
        for (const won of results) best = Math.max(best, (now = won ? now + 1 : 0));
        return { ...one, value: best, keys: [best], ready: best > 1 }; // 한 판 이긴 것은 연승이 아니다
      })),
      plays: ranked(people.map((name) => {
        const mine = plays.filter((play) => play.names.includes(name)).length;
        return { name, value: mine, plays: mine, wins: 0, keys: [mine], ready: true };
      })),
    },
    games: [...wonBy].flatMap(([gameId, game]) => {
      const wins = Math.max(0, ...game.wins.values());
      const names = [...game.wins].filter(([, count]) => count === wins).map(([name]) => name).sort((a, b) => a.localeCompare(b, "ko"));
      return wins ? [{ gameId, gameName: game.gameName, plays: game.plays, wins, names }] : [];
    }).sort((a, b) => b.plays - a.plays || a.gameName.localeCompare(b.gameName, "ko")),
  };
}
