import type { GameInfo } from "../types";

export default {
  id: "saboteur",
  name: "사보타지 20주년",
  players: { min: 2, max: 12 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [5, 6, 7, 8],
  difficulty: 1,
  genres: ["추리·심리", "카드"],
} satisfies GameInfo;
