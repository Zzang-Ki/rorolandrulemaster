import type { GameInfo } from "../types";

export default {
  id: "marco-polo-2",
  name: "마르코 폴로 2",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "2, 15" },
  time: { min: 60, max: 120 },
  timeSource: { from: "unchecked" },
  bestPlayers: [3, 4],
  difficulty: 4,
  genres: ["전략", "주사위"],
} satisfies GameInfo;
