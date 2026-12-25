import type { Player, ResultKind } from "../games/types";
import type { PlayRecord } from "./session";

/** 한 판 적기에서 묻는 방식. winner는 이긴 사람, loser는 진 사람을 고른다. */
export type LogType = "high" | "low" | "winner" | "loser" | "rank" | "coop";

/** 직접 적은 한 판. 무엇을 물어봤는지(type)와 답만 담는다. 등수는 placesOf가 매긴다. */
export interface Log {
  type: LogType;
  /** 점수를 비워 둔 사람은 들어 있지 않다 */
  scores?: Record<string, number>;
  /** 1등이 같은 점수일 때 이긴 사람을 따로 골랐으면 */
  tieWinner?: string;
  /** winner면 이긴 사람들, loser면 진 사람 */
  picked?: string[];
  /** 1등부터 순서대로 */
  order?: string[];
  /** 다 같이 하는 게임에서 이겼는지 */
  won?: boolean;
}

interface Rules {
  result?: ResultKind;
  winners?: "one" | "any";
}

/** 편 게임은 이긴 편 사람들을 모두 고르면 되므로 winner와 같다 */
export function logTypeOf({ result }: Rules): LogType {
  return !result ? "high" : result === "team" ? "winner" : result;
}

/** 여러 명을 고르거나 아무도 안 고를 수 있는지 */
export const manyWinners = ({ result, winners }: Rules) => result === "team" || winners === "any" || !result;

export interface Place {
  player: Player;
  /** "1등", "승리"처럼 이름 앞에 쓰는 말. 없으면 빈 칸 */
  label: string;
  points: number | null;
  tone: "win" | "lose" | "";
}

export function rankScores(ids: string[], log: Log): { id: string; rank: number | null; points: number | null }[] {
  const points = (id: string) => log.scores?.[id] ?? null;
  const sign = log.type === "low" ? -1 : 1;
  const ahead = (a: string, b: string) => {
    const [x, y] = [points(a), points(b)];
    if (x === null || y === null) return y === null && x !== null;
    if (x !== y) return (x - y) * sign > 0;
    return log.tieWinner === a && a !== b;
  };
  return ids
    .map((id) => ({ id, points: points(id), rank: points(id) === null ? null : 1 + ids.filter((other) => ahead(other, id)).length }))
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || 0);
}

/** 점수가 같은 1등들. 한 명이면 비어 있다. */
export function topTie(ids: string[], log: Log): string[] {
  const top = rankScores(ids, { ...log, tieWinner: undefined }).filter((one) => one.rank === 1).map((one) => one.id);
  return top.length > 1 ? top : [];
}

/** 어떤 방식으로 적은 기록이든 화면에 쓸 순서와 말로 바꾼다. 날짜만 적은 옛 기록은 빈 목록. */
export function placesOf(record: PlayRecord): Place[] {
  const byId = new Map(record.players.map((player) => [player.id, player]));
  const ids = record.players.map((player) => player.id);
  const place = (id: string, label: string, points: number | null, tone: Place["tone"]): Place[] => {
    const player = byId.get(id);
    return player ? [{ player, label, points, tone }] : [];
  };
  if (record.summary) {
    return [...record.summary.standings]
      .sort((a, b) => a.rank - b.rank)
      .flatMap((one) => place(one.playerId, `${one.rank}등`, one.total, one.rank === 1 ? "win" : ""));
  }
  const { log } = record;
  if (!log) return [];
  switch (log.type) {
    case "high":
    case "low":
      return rankScores(ids, log).flatMap((one) => place(one.id, one.rank === null ? "" : `${one.rank}등`, one.points, one.rank === 1 ? "win" : ""));
    case "rank":
      return (log.order ?? []).flatMap((id, i) => place(id, `${i + 1}등`, null, i === 0 ? "win" : ""));
    case "winner":
    case "loser": {
      const picked = log.picked ?? [];
      const lose = log.type === "loser";
      const chosen = ids.filter((id) => picked.includes(id)).flatMap((id) => place(id, lose ? "패배" : "승리", null, lose ? "lose" : "win"));
      const none = !lose && !picked.length;
      return [...chosen, ...ids.filter((id) => !picked.includes(id)).flatMap((id) => place(id, none ? "패배" : "", null, none ? "lose" : ""))];
    }
    case "coop":
      return ids.flatMap((id) => place(id, log.won ? "승리" : "패배", null, log.won ? "win" : "lose"));
  }
}

/** "가영이", "나나가". 한글이 아니면 "가"를 붙인다. */
export function subject(name: string): string {
  const code = name.charCodeAt(name.length - 1) - 0xac00;
  return `${name}${code >= 0 && code < 11172 && code % 28 ? "이" : "가"}`;
}

/** 결과 화면의 큰 글씨 */
export function headline(record: PlayRecord): { text: string; won: boolean } {
  const { log } = record;
  if (log?.type === "coop") return log.won ? { text: "다 같이 이겼어요!", won: true } : { text: "이번에는 졌어요", won: false };
  const places = placesOf(record);
  const names = (tone: Place["tone"]) => places.filter((one) => one.tone === tone).map((one) => one.player.name);
  if (log?.type === "loser") return { text: `${subject(names("lose").join(", "))} 졌어요`, won: false };
  const winners = names("win");
  if (!winners.length) return { text: "아무도 못 이겼어요", won: false };
  if (winners.length > 4) return { text: `${winners[0]} 외 ${winners.length - 1}명이 이겼어요!`, won: true };
  return { text: `${subject(winners.join(", "))} 이겼어요!`, won: true };
}
