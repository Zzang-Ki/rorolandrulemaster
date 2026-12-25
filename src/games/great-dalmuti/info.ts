import type { GameInfo } from "../types";

export default {
  id: "great-dalmuti",
  name: "위대한 달무티",
  players: { min: 4, max: 8 },
  playersSource: { from: "rulebook", page: "표지" },
  time: { min: 30, max: 30 },
  timeSource: { from: "unchecked" },
  bestPlayers: [6, 7],
  difficulty: 1,
  genres: ["파티", "카드"],
} satisfies GameInfo;
