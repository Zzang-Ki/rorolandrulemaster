import type { GameInfo } from "../types";

export default {
  id: "spyfall-2",
  name: "스파이폴 2",
  players: { min: 3, max: 12 },
  playersSource: { from: "unchecked" },
  time: { min: 15, max: 15 },
  timeSource: { from: "unchecked" },
  bestPlayers: [6, 7, 8],
  difficulty: 1,
  genres: ["추리·심리", "파티"],
} satisfies GameInfo;
