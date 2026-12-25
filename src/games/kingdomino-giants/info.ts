import type { GameInfo } from "../types";

export default {
  id: "kingdomino-giants",
  name: "킹도미노: 거인의 시대",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 20 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [5],
  difficulty: 2,
  genres: ["타일 놓기"],
  expansionOf: "kingdomino",
  note: "확장판이라 킹도미노 기본판이 함께 필요해요.",
} satisfies GameInfo;
