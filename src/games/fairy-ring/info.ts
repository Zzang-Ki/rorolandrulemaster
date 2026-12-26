import type { GameInfo } from "../types";

export default {
  id: "fairy-ring",
  name: "페어리 링",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 40, max: 40 },
  timeSource: { from: "korean" },
  bestPlayers: [3, 4],
  difficulty: 3,
  weight: 2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/30ItJhqb7F/fairy-ring",
  genres: ["카드"],
  description: "버섯 카드로 마을을 꾸미고, 요정을 버섯 고리를 따라 옮기며 마나를 모으는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "마나",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-rprod/storage/games/fairy_ring/rules/fai-en01-rules-1720176494yaEgR.pdf", lang: "en", kind: "pdf", edition: "2024년판" },
} satisfies GameInfo;
