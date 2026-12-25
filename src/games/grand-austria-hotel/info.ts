import type { GameInfo } from "../types";

export default {
  id: "grand-austria-hotel",
  name: "그랜드 오스트리아 호텔",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "4" },
  time: { min: 60, max: 120 },
  timeSource: { from: "unchecked" },
  bestPlayers: [2, 3],
  difficulty: 4,
  genres: ["전략", "주사위"],
} satisfies GameInfo;
