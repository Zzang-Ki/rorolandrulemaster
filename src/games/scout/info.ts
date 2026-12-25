import type { GameInfo } from "../types";

export default {
  id: "scout",
  name: "스카우트",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 2,
  genres: ["카드"],
} satisfies GameInfo;
