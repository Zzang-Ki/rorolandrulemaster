import type { GameInfo } from "../types";

export default {
  id: "splendor",
  name: "스플렌더",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 30, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [3],
  difficulty: 2,
  weight: 1.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/16MeWRTs8l/splendor",
  genres: ["전략", "카드"],
  description: "보석 토큰으로 카드를 사고, 산 카드가 다시 보석이 되어 더 비싼 카드를 사는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점. 15점이 나온 라운드까지 하고 비교",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-spacecowboys/uploads/2025/10/SCSPL01EN_SPLENDOR_RULES_LIGHT.pdf", lang: "en", kind: "pdf", edition: "2024년 개정판" },
} satisfies GameInfo;
