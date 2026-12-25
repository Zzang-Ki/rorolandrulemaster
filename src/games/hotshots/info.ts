import type { GameInfo } from "../types";

export default {
  id: "hotshots",
  name: "핫샷",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 60, max: 60 },
  timeSource: { from: "unchecked" },
  bestPlayers: [3, 4],
  difficulty: 2,
  genres: ["협력", "주사위"],
} satisfies GameInfo;
