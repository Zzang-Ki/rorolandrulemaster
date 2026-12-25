import type { GameInfo } from "../types";

export default {
  id: "terraforming-mars",
  name: "테라포밍 마스",
  players: { min: 1, max: 5 },
  playersSource: { from: "korean" },
  time: { min: 90, max: 120 },
  timeSource: { from: "korean" },
  bestPlayers: [3],
  difficulty: 4,
  genres: ["전략", "카드"],
} satisfies GameInfo;
