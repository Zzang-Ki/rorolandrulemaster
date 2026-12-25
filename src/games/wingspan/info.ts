import type { GameInfo } from "../types";

export default {
  id: "wingspan",
  name: "윙스팬",
  players: { min: 1, max: 5 },
  playersSource: { from: "korean" },
  time: { min: 40, max: 70 },
  timeSource: { from: "korean" },
  bestPlayers: [3],
  difficulty: 3,
  genres: ["전략", "카드"],
} satisfies GameInfo;
