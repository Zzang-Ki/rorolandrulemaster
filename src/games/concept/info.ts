import type { GameInfo } from "../types";

export default {
  id: "concept",
  name: "콘셉트",
  players: { min: 4, max: 12 },
  playersSource: { from: "official" },
  time: { min: 40, max: 40 },
  timeSource: { from: "official" },
  bestPlayers: [6, 8],
  difficulty: 1,
  weight: 1.4,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/azi9zgFySV/concept",
  genres: ["단어·연상", "파티"],
  description: "말로 하지 않고 그림 아이콘에 표시를 올려 단어를 설명하고 맞히는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "개인 점수 토큰. 짝을 지어 문제를 내도 점수는 각자 받아요",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-rprod/storage/downloads/games/concept/rules/concept-rules-kr-1608024082eNuPy.pdf", lang: "ko", kind: "pdf", edition: "4쪽" },
} satisfies GameInfo;
