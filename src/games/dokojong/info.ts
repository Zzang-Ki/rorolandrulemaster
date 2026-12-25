import type { GameInfo } from "../types";

export default {
  id: "dokojong",
  name: "도코종",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 1,
  genres: ["추리·심리"],
} satisfies GameInfo;
