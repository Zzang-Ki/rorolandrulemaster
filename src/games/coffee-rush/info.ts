import type { GameInfo } from "../types";

export default {
  id: "coffee-rush",
  name: "커피러시",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [3],
  difficulty: 2,
  genres: ["전략"],
} satisfies GameInfo;
