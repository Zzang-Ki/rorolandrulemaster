import type { GameInfo } from "../types";

export default {
  id: "eldritch-horror",
  name: "엘드리치 호러",
  players: { min: 1, max: 8 },
  playersSource: { from: "korean" },
  time: { min: 120, max: 240 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 5,
  weight: 3.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/lcYcVvUL18/eldritch-horror",
  genres: ["협력", "테마·모험", "주사위"],
  description: "세계를 누비는 조사자가 되어 힘을 합쳐 단서를 모으고, 고대의 존재가 깨어나는 것을 막는 모험 게임이에요.",
  scoring: "tally",
  result: "coop",
  resultNote: "모두 함께 이기거나 져요",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-fantasyflightgames/uploads/2026/09/eh01_rulebook.pdf", lang: "en", kind: "pdf", edition: "본책, 참조 가이드 별도" },
} satisfies GameInfo;
