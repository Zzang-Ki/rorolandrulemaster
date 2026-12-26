import type { GameInfo } from "../types";

export default {
  id: "pictures",
  name: "픽처스",
  players: { min: 3, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [4, 5],
  difficulty: 1,
  weight: 1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/vepmotxY2C/pictures",
  genres: ["파티", "단어·연상"],
  description: "신발끈, 막대, 돌 같은 재료로 사진을 표현하고 서로 무엇을 만들었는지 맞히는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "5라운드 점수 합",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://www.pd-verlag.de/WebRoot/HostEurope/Shops/es719366/MediaGallery/Spielregeln/Pictures_Rules_EN_web_2.0.pdf", lang: "en", kind: "pdf", edition: "1쪽" },
} satisfies GameInfo;
