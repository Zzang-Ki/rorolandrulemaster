import type { GameInfo } from "../types";

export default {
  id: "la-vina",
  name: "라 비냐",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 30, max: 45 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [4],
  difficulty: 2,
  genres: ["카드"],
} satisfies GameInfo;
