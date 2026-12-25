import type { GameInfo } from "../types";

export default {
  id: "flip-7",
  name: "플립 7",
  players: { min: 3, max: null },
  playersSource: { from: "rulebook" },
  time: { min: 20, max: 20 },
  timeSource: { from: "rulebook" },
  bestPlayers: [5, 6, 7],
  difficulty: 1,
  genres: ["카드", "파티"],
} satisfies GameInfo;
