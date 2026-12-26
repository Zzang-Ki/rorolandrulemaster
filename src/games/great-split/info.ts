import type { GameInfo } from "../types";

export default {
  id: "great-split",
  name: "더 그레이트 스플릿",
  players: { min: 2, max: 7 },
  playersSource: { from: "rulebook", page: "2, 12" },
  time: { min: 45, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 2,
  weight: 1.9,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/sqV11H9b8a/the-great-split",
  genres: ["카드", "전략"],
  description: "손에 든 카드를 두 묶음으로 나눠 옆 사람에게 고르게 하고, 남은 묶음으로 내 수집품을 키우는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "명성 점수",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://horribleguild.com/eu/wp-content/uploads/2022/08/TGS_Rulebook-EN_v17_Web.pdf", lang: "en", kind: "pdf", edition: "2022년판" },
} satisfies GameInfo;
