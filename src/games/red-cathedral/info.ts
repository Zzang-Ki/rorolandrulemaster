import type { GameInfo } from "../types";

export default {
  id: "red-cathedral",
  name: "붉은 대성당",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook" },
  time: { min: 80, max: 80 },
  timeSource: { from: "rulebook" },
  bestPlayers: [2, 3],
  difficulty: 3,
  genres: ["전략", "주사위"],
} satisfies GameInfo;
