import type { GameInfo } from "../types";

export default {
  id: "viticulture",
  name: "비티컬처 에센셜 에디션",
  players: { min: 1, max: 6 },
  playersSource: { from: "official" },
  time: { min: 60, max: 90 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 3,
  genres: ["전략"],
} satisfies GameInfo;
