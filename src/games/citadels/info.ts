import type { GameInfo } from "../types";

export default {
  id: "citadels",
  name: "시타델",
  players: { min: 2, max: 8 },
  playersSource: { from: "rulebook", page: "3, 7" },
  time: { min: 30, max: 60 },
  timeSource: { from: "korean" },
  bestPlayers: [5, 6],
  difficulty: 3,
  weight: 2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/PN0bbcTaS5/citadels",
  genres: ["카드", "추리·심리"],
  description: "매 라운드 비밀리에 직업을 골라 능력을 쓰고, 건물을 지어 가장 값진 도시를 세우는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "도시 점수",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-zman/uploads/2024/10/zc01-rulebook_web.pdf", lang: "en", kind: "pdf", edition: "2021년판" },
} satisfies GameInfo;
