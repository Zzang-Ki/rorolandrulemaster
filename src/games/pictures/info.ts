import type { GameInfo } from "../types";

export default {
  id: "pictures",
  name: "픽처스",
  players: { min: 3, max: 5 },
  playersSource: { from: "unchecked" },
  time: { min: 20, max: 30 },
  timeSource: { from: "unchecked" },
  bestPlayers: [4, 5],
  difficulty: 1,
  genres: ["파티", "단어·연상"],
} satisfies GameInfo;
