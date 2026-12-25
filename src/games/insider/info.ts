import type { GameInfo } from "../types";

export default {
  id: "insider",
  name: "인사이더",
  players: { min: 4, max: 8 },
  playersSource: { from: "official" },
  time: { min: 15, max: 15 },
  timeSource: { from: "official" },
  bestPlayers: [5, 6, 7],
  difficulty: 1,
  genres: ["단어·연상", "추리·심리"],
} satisfies GameInfo;
