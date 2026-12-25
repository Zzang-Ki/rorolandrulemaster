import type { GameInfo } from "../types";

export default {
  id: "perudo",
  name: "페루도",
  players: { min: 2, max: 6 },
  playersSource: { from: "official" },
  time: { min: 15, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [5, 6],
  difficulty: 1,
  genres: ["주사위", "추리·심리"],
} satisfies GameInfo;
