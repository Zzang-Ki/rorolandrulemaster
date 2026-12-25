import type { GameInfo } from "../types";

export default {
  id: "carcassonne",
  name: "카르카손",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 45, max: 60 },
  timeSource: { from: "official" },
  bestPlayers: [2, 3],
  difficulty: 2,
  genres: ["타일 놓기"],
} satisfies GameInfo;
