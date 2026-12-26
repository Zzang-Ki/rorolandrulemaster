import type { GameInfo } from "../types";

export default {
  id: "red-cathedral",
  name: "붉은 대성당",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 80, max: 80 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [2, 3],
  difficulty: 4,
  weight: 2.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/bFaB5lOc4C/the-red-cathedral",
  genres: ["전략", "주사위"],
  description: "주사위로 자재를 모아 모스크바의 성 바실리 대성당을 경쟁하며 지어 올리는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "승점",
} satisfies GameInfo;
