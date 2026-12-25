import type { GameInfo } from "../types";

export default {
  id: "dominion",
  name: "도미니언",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "3" },
  time: { min: 30, max: 30 },
  timeSource: { from: "unchecked" },
  bestPlayers: [2, 3],
  difficulty: 3,
  genres: ["카드", "전략"],
  note: "룰북 9쪽에 5~6명이 하는 방법도 있어요.",
} satisfies GameInfo;
