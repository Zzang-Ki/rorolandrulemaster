import type { GameInfo } from "../types";

export default {
  id: "grand-austria-hotel",
  name: "그랜드 오스트리아 호텔",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "4" },
  time: { min: 90, max: 90 },
  timeSource: { from: "korean" },
  bestPlayers: [2, 3],
  difficulty: 5,
  weight: 3.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/Vy-DxIDI67/grand-austria-hotel",
  genres: ["전략", "주사위"],
  description: "주사위를 골라 쓰며 손님을 대접하고 객실을 채워, 빈 최고의 호텔을 만드는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  rulebook: { url: "https://www.lookout-spiele.de/upload/en_grandaustriahotel.html_GAH_Retail21_Rules_152_EN_WEB.pdf", lang: "en", kind: "pdf", edition: "2022년판" },
} satisfies GameInfo;
