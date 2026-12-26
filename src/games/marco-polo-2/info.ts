import type { GameInfo } from "../types";

export default {
  id: "marco-polo-2",
  name: "마르코 폴로 2",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "2, 8" },
  time: { min: 60, max: 120 },
  timeSource: { from: "korean" },
  bestPlayers: [3, 4],
  difficulty: 5,
  weight: 3.4,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/_OiJ6a2KXj/marco-polo-ii-im-auftrag-des-khan",
  genres: ["전략", "주사위"],
  description: "주사위를 일꾼처럼 써서 상품을 모으고, 동방 곳곳을 여행하며 계약을 이루는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  tieBreak: "동점이면 낙타가 많은 쪽",
  rulebook: { url: "https://www.hans-im-glueck.de/wp-content/uploads/2023/06/Marco-Polo-II-Rulebook_EN.pdf", lang: "en", kind: "pdf", edition: "2019년판" },
} satisfies GameInfo;
