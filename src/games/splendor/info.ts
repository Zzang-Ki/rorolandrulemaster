import type { GameInfo } from "../types";

export default {
  id: "splendor",
  name: "스플렌더",
  players: { min: 2, max: 4 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [3],
  difficulty: 2,
  genres: ["전략", "카드"],
} satisfies GameInfo;
