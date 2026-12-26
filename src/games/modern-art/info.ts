import type { GameInfo } from "../types";

export default {
  id: "modern-art",
  name: "모던 아트",
  players: { min: 3, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 60, max: 60 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 3,
  weight: 2.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/LY5SMfIUvQ/modern-art",
  genres: ["경매·경제", "카드"],
  description: "화상이 되어 그림을 경매에 부치고 사들이며, 어느 화가가 뜰지 내다보고 돈을 버는 경매 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "끝났을 때 가진 돈",
  rulebook: { url: "http://dicetreegames.com/home/web/products/ma_rulebook_3rd.pdf", lang: "ko", kind: "pdf", edition: "2017년판" },
} satisfies GameInfo;
