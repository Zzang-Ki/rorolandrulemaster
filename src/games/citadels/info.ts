import type { GameInfo } from "../types";

export default {
  id: "citadels",
  name: "시타델",
  players: { min: 2, max: 8 },
  playersSource: { from: "korean" },
  time: { min: 30, max: 60 },
  timeSource: { from: "korean" },
  bestPlayers: [5, 6],
  difficulty: 2,
  genres: ["카드", "추리·심리"],
} satisfies GameInfo;
