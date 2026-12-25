import type { GameInfo } from "../types";

export default {
  id: "bang",
  name: "뱅!",
  players: { min: 4, max: 7 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 40 },
  timeSource: { from: "unchecked" },
  bestPlayers: [5, 6, 7],
  difficulty: 2,
  genres: ["카드", "추리·심리"],
} satisfies GameInfo;
