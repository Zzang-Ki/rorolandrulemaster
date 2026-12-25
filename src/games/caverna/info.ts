import type { GameInfo } from "../types";

export default {
  id: "caverna",
  name: "카베르나",
  players: { min: 1, max: 7 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 30, max: 30, perPlayer: true },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [2, 3, 4],
  difficulty: 4,
  genres: ["전략"],
} satisfies GameInfo;
