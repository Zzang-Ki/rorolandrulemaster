import type { GameInfo } from "../types";

export default {
  id: "crazy-time",
  name: "크레이지 타임",
  players: null,
  playersSource: { from: "unchecked" },
  time: null,
  timeSource: { from: "unchecked" },
  bestPlayers: [],
  difficulty: 1,
  genres: ["파티", "카드"],
} satisfies GameInfo;
