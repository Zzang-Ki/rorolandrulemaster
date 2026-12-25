import type { GameInfo } from "../types";

export default {
  id: "kingdomino",
  name: "킹도미노",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "표지" },
  time: { min: 15, max: 15 },
  timeSource: { from: "rulebook", page: "표지" },
  bestPlayers: [3, 4],
  difficulty: 1,
  genres: ["타일 놓기"],
} satisfies GameInfo;
