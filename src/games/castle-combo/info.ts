import type { GameInfo } from "../types";

export default {
  id: "castle-combo",
  name: "캐슬 콤보",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "표지" },
  time: { min: 25, max: 25 },
  timeSource: { from: "rulebook", page: "표지" },
  bestPlayers: [3, 4],
  difficulty: 1,
  genres: ["카드"],
} satisfies GameInfo;
