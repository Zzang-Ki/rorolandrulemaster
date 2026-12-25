import type { GameInfo } from "../types";

export default {
  id: "avalon",
  name: "아발론",
  players: { min: 5, max: 10 },
  playersSource: { from: "unchecked" },
  time: { min: 30, max: 30 },
  timeSource: { from: "unchecked" },
  bestPlayers: [7, 8],
  difficulty: 2,
  genres: ["추리·심리", "파티"],
} satisfies GameInfo;
