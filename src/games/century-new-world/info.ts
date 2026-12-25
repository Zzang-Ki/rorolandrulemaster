import type { GameInfo } from "../types";

export default {
  id: "century-new-world",
  name: "센추리3: 신대륙의 개척자",
  players: { min: 2, max: 4 },
  playersSource: { from: "official" },
  time: { min: 45, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 3,
  genres: ["전략"],
} satisfies GameInfo;
