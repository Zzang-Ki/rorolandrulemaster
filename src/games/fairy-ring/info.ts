import type { GameInfo } from "../types";

export default {
  id: "fairy-ring",
  name: "페어리 링",
  players: { min: 2, max: 4 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 2,
  genres: ["카드"],
} satisfies GameInfo;
