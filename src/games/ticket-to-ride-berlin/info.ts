import type { GameInfo } from "../types";

export default {
  id: "ticket-to-ride-berlin",
  name: "티켓 투 라이드 베를린",
  players: { min: 2, max: 4 },
  playersSource: { from: "official" },
  time: { min: 10, max: 15 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/JFk6WZ7FNH/ticket-to-ride-berlin",
  genres: ["전략"],
  description: "베를린의 전차와 지하철 노선을 이어 목적지 티켓을 이루는, 짧게 즐기는 티켓 투 라이드예요.",
  scoring: "tally",
  result: "high",
  resultNote: "노선과 목적지 점수",
  tieBreak: "동점이면 이룬 목적지 티켓이 많은 쪽",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2024/07/720065-T2RBL-Rules-EN-26042023.pdf", lang: "en", kind: "pdf", edition: "2023년판" },
} satisfies GameInfo;
