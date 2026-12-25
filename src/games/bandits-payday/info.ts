import type { GameInfo } from "../types";

export default {
  id: "bandits-payday",
  name: "도적단의 월급날",
  players: { min: 2, max: 4 },
  playersSource: { from: "korean" },
  time: { min: 15, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 1,
  genres: ["카드", "추리·심리"],
} satisfies GameInfo;
