import type { GameInfo } from "../types";

export default {
  id: "ark-nova",
  name: "아크 노바",
  players: { min: 1, max: 4 },
  playersSource: { from: "official" },
  time: { min: 90, max: 150 },
  timeSource: { from: "official" },
  bestPlayers: [2, 3],
  difficulty: 5,
  genres: ["전략", "카드"],
} satisfies GameInfo;
