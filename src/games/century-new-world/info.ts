import type { GameInfo } from "../types";

export default {
  id: "century-new-world",
  name: "센추리3: 신대륙의 개척자",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 3,
  weight: 2.1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/byXLJZDjBM/century-a-new-world",
  genres: ["전략"],
  description: "신대륙에 일꾼을 보내 물자를 모으고 바꿔서 점수 카드를 가져오는 센추리 시리즈의 세 번째 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  tieBreak: "동점이면 마지막 차례를 한 쪽",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-nextmove/uploads/sites/4/2024/06/EN-C3-Rules-2019-03-12_compressed.pdf", lang: "en", kind: "pdf", edition: "2019년판" },
} satisfies GameInfo;
