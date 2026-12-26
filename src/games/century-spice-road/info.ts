import type { GameInfo } from "../types";

export default {
  id: "century-spice-road",
  name: "센추리1: 향신료의 길",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 30, max: 45 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 2,
  weight: 1.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/r4VTir5lkN/century-spice-road",
  genres: ["전략", "카드"],
  description: "상인 카드를 모아 향신료를 더 귀한 향신료로 바꿔 가며 점수 카드를 사는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  tieBreak: "동점이면 마지막 차례를 한 쪽",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-nextmove/uploads/sites/4/2024/06/EN-Century-Spice-Road-Rules_2024_compressed.pdf", lang: "en", kind: "pdf", edition: "2024년판" },
} satisfies GameInfo;
