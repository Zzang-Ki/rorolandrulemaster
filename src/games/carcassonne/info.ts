import type { GameInfo } from "../types";

export default {
  id: "carcassonne",
  name: "카르카손",
  players: { min: 2, max: 5 },
  playersSource: { from: "korean" },
  time: { min: 35, max: 35 },
  timeSource: { from: "korean" },
  bestPlayers: [2, 3],
  difficulty: 2,
  weight: 1.9,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/H_Bp2e4gDC/carcassonne",
  genres: ["타일 놓기"],
  description: "타일을 이어 붙여 길과 도시를 만들고, 내 사람을 올려 점수를 차지하는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "점수판 점수",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://www.hans-im-glueck.de/wp-content/uploads/2024/11/Carcassonne-v3_Rulesheet_EN_web.pdf", lang: "en", kind: "pdf", edition: "2023년 3판" },
} satisfies GameInfo;
