import type { GameInfo } from "../types";

export default {
  id: "skull-king",
  name: "스컬킹",
  players: { min: 2, max: 8 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5, 6],
  difficulty: 2,
  genres: ["카드", "추리·심리"],
} satisfies GameInfo;
