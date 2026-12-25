import type { GameInfo } from "../types";

export default {
  id: "century-spice-road",
  name: "센추리1: 향신료의 길",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook" },
  time: { min: 30, max: 45 },
  timeSource: { from: "unchecked" },
  bestPlayers: [3, 4],
  difficulty: 2,
  genres: ["전략", "카드"],
} satisfies GameInfo;
