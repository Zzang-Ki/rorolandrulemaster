import type { GameInfo } from "../types";

export default {
  id: "skull-king",
  name: "스컬킹",
  players: { min: 2, max: 8 },
  playersSource: { from: "official" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5, 6],
  difficulty: 2,
  weight: 1.7,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/nWQ3P8Ufah/skull-king",
  genres: ["카드"],
  description: "이번 라운드에 몇 번 이길지 미리 외치고, 해적과 인어 카드를 섞어 그 수를 정확히 맞히는 트릭 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "10라운드 점수 합. 0점 아래로도 내려가요",
  rulebook: { url: "https://cdn.shopify.com/s/files/1/0565/3230/4053/files/sk_rulebook_optimized.pdf", lang: "en", kind: "pdf", edition: "2021년판" },
} satisfies GameInfo;
