import type { GameInfo } from "../types";

export default {
  id: "kingdomino",
  name: "킹도미노",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "2, 3" },
  time: { min: 15, max: 15 },
  timeSource: { from: "rulebook", page: "17, 20" },
  bestPlayers: [3, 4],
  difficulty: 1,
  weight: 1.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/f6wzmrIbqg/kingdomino",
  genres: ["타일 놓기"],
  description: "도미노처럼 생긴 땅 타일을 골라 이어서 5×5 왕국을 만드는 가벼운 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "왕국 점수. 땅 넓이 × 왕관 수의 합",
  rulebook: { url: "https://blueorangegames.eu/wp-content/uploads/2025/01/Kingdomino-V2-rules-UK.pdf", lang: "en", kind: "pdf", edition: "2024년 신판" },
} satisfies GameInfo;
