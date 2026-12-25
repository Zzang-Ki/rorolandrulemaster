import { applyFilter, type Filter } from "./filter";
import { longestTime, type Game } from "./library";

export interface Pick {
  game: Game;
  reasons: string[];
}

const DAY = 24 * 60 * 60 * 1000;

/** 한국 시간 기준 날짜 차이. 어젯밤에 한 게임은 "1일 전" */
export function daysSince(iso: string, now: Date): number {
  const day = (date: Date) => Math.floor((date.getTime() - date.getTimezoneOffset() * 60_000) / DAY);
  return Math.max(0, day(now) - day(new Date(iso)));
}

/**
 * 조건에 맞는 게임 중 최대 3개.
 * 1순위 추천 인원에 맞는지, 2순위 최근에 안 했는지. 점수가 같으면 매번 다르게 섞는다.
 */
export function recommend(
  games: Game[],
  filter: Filter,
  lastPlayed: Map<string, string>,
  now: Date,
  random: () => number,
  limit = 3,
): Pick[] {
  const count = filter.players;
  return applyFilter(games, filter)
    .map((game) => {
      const reasons: string[] = [];
      let score = 0;
      if (count !== null && game.bestPlayers.includes(count)) {
        score += 10;
        reasons.push(`${count}명이 하기 딱 좋은 게임이에요`);
      } else if (count !== null) {
        reasons.push(`${count}명도 할 수 있어요`);
      }

      const last = lastPlayed.get(game.id);
      if (!last) {
        score += 4;
        reasons.push("아직 룰마에 한 기록이 없어요");
      } else {
        const days = daysSince(last, now);
        score += days >= 30 ? 4 : days >= 14 ? 2 : days >= 7 ? 0 : -8;
        reasons.push(days === 0 ? "오늘 한 게임이에요" : `마지막으로 한 지 ${days}일 됐어요`);
      }

      const minutes = longestTime(game, count);
      if (minutes !== null) reasons.push(`길어도 ${minutes}분이면 끝나요`);
      return { game, reasons, score, shuffle: random() };
    })
    .sort((a, b) => b.score - a.score || a.shuffle - b.shuffle)
    .slice(0, limit)
    .map(({ game, reasons }) => ({ game, reasons }));
}
