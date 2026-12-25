import type { GameInfo } from "../types";

export default {
  id: "catan",
  name: "카탄의 개척자",
  players: { min: 3, max: 4 },
  playersSource: { from: "korean" },
  time: { min: 75, max: 75 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 2,
  genres: ["전략", "주사위"],
  note: "5판 기준이에요.",
} satisfies GameInfo;
