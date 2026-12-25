import type { GameInfo } from "../types";

export default {
  id: "deep-sea-adventure",
  name: "해저탐험",
  players: { min: 2, max: 6 },
  playersSource: { from: "official" },
  time: { min: 30, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5, 6],
  difficulty: 1,
  genres: ["주사위", "파티"],
} satisfies GameInfo;
