import type { GameInfo } from "../types";

export default {
  id: "the-gang",
  name: "갱스터",
  players: { min: 3, max: 6 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 20 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [4, 5],
  difficulty: 2,
  weight: 1.6,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/1OK756RBFP/the-gang",
  genres: ["협력", "카드"],
  description: "말없이 칩만 옮겨 서로의 패가 몇 번째로 센지 맞히는, 텍사스 홀덤을 바탕으로 한 협력 게임이에요.",
  scoring: "live",
  result: "coop",
  resultNote: "모두 함께 이기거나 져요. 금고 세 번을 열면 승리, 경보 세 번이면 패배",
  rulebook: { url: "https://cdn.shopify.com/s/files/1/0104/6331/3977/files/683887_TheGang_Manual-Web_051624.pdf?v=1780594213", lang: "en", kind: "pdf", edition: "2024년판" },
} satisfies GameInfo;
