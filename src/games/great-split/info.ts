import type { GameInfo } from "../types";

export default {
  id: "great-split",
  name: "더 그레이트 스플릿",
  players: { min: 2, max: 7 },
  playersSource: { from: "rulebook", page: "2, 12" },
  time: { min: 45, max: 45 },
  timeSource: { from: "unchecked" },
  bestPlayers: [4, 5],
  difficulty: 2,
  genres: ["카드", "전략"],
} satisfies GameInfo;
