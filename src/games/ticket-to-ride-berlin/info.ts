import type { GameInfo } from "../types";

export default {
  id: "ticket-to-ride-berlin",
  name: "티켓 투 라이드 베를린",
  players: { min: 2, max: 4 },
  playersSource: { from: "official" },
  time: { min: 15, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 1,
  genres: ["전략"],
} satisfies GameInfo;
