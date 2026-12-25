import type { GameInfo } from "../types";

export default {
  id: "seven-wonders",
  name: "세븐 원더스",
  players: { min: 3, max: 7 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 3,
  genres: ["전략", "카드"],
} satisfies GameInfo;
