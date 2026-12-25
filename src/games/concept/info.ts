import type { GameInfo } from "../types";

export default {
  id: "concept",
  name: "콘셉트",
  players: { min: 4, max: 12 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [6, 8],
  difficulty: 1,
  genres: ["단어·연상", "파티"],
} satisfies GameInfo;
