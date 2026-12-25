import type { GameInfo } from "../types";

export default {
  id: "in-a-grove",
  name: "덤불속",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 1,
  genres: ["추리·심리"],
} satisfies GameInfo;
