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
  weight: 1.6,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/xUlbayj2zE/kingdomino-age-of-giants",
  genres: ["타일 놓기"],
  expansionOf: "kingdomino",
  note: "확장판이라 킹도미노 기본판이 함께 필요해요.",
  description: "킹도미노에 왕관을 가리는 거인과 새로운 목표를 더하고, 5명까지 할 수 있게 해 주는 확장이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "왕국 점수",
  rulebook: { url: "https://blueorangegames.eu/wp-content/uploads/2018/05/KINGDOMINO-AOG_rules_UK.pdf", lang: "en", kind: "pdf", edition: "2018년 파일" },
} satisfies GameInfo;
