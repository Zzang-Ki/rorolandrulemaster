import type { GameInfo } from "../types";

export default {
  id: "moon-adventure",
  name: "월면탐험",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 40, max: 40 },
  timeSource: { from: "official" },
  bestPlayers: [4],
  difficulty: 2,
  genres: ["협력", "주사위"],
} satisfies GameInfo;
