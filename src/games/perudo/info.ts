import type { GameInfo } from "../types";

export default {
  id: "perudo",
  name: "페루도",
  players: { min: 2, max: 6 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 15, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [5, 6],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/vfnHOKSV1F/liars-dice",
  genres: ["주사위", "추리·심리"],
  description: "컵 속에 숨긴 주사위로 전체 눈의 개수를 부르고, 거짓말 같으면 잡아내는 블러핑 게임이에요.",
  scoring: "live",
  result: "winner",
  winners: "one",
  resultNote: "점수 없이 끝까지 주사위가 남은 한 사람이 승리",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-zygomatic/uploads/2026/03/ZYGPER01FREN_RULES_EN_20240808.pdf", lang: "en", kind: "pdf", edition: "2024년판" },
} satisfies GameInfo;
