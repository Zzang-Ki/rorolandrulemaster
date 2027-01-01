import type { GameInfo } from "../types";

export default {
  id: "bang",
  name: "뱅!",
  players: { min: 4, max: 7 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 40 },
  timeSource: { from: "korean" },
  bestPlayers: [5, 6, 7],
  difficulty: 2,
  weight: 1.6,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/Ex-Tlph964/bang",
  genres: ["카드", "추리·심리"],
  description: "보안관, 무법자, 배신자가 정체를 숨기고 총격전을 벌이는 서부극 카드 게임이에요.",
  scoring: "live",
  result: "winner",
  winners: "any",
  teamsFrom: 4,
  resultNote: "점수 없이 역할마다 승리 조건이 달라요. 이긴 사람을 여러 명 고를 수 있어야 해요",
  rulebook: { url: "https://www.dvgiochi.com/giochi/bang/download/Bang_rules_ENG.pdf", lang: "en", kind: "pdf", edition: "4판" },
} satisfies GameInfo;
