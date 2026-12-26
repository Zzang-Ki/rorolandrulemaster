import type { GameInfo } from "../types";

export default {
  id: "coffee-rush",
  name: "커피러시",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [3],
  difficulty: 2,
  weight: 1.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/JXpGHS9ibT/coffee-rush",
  genres: ["전략"],
  description: "말을 움직여 재료를 모으고, 밀리는 주문을 제때 만들어 내는 카페 바리스타 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "평점",
  rulebook: { url: "https://cdnfile.koreaboardgames.com/_data/QR/Rules_EN/CoffeeRush_Rules_EN_web.pdf", lang: "en", kind: "pdf", edition: "2023년판" },
} satisfies GameInfo;
