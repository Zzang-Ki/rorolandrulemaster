import type { GameInfo } from "../types";

export default {
  id: "clank-catacombs",
  name: "클랭크! 카타콤",
  players: { min: 2, max: 4 },
  playersSource: { from: "unchecked" },
  time: { min: 45, max: 90 },
  timeSource: { from: "unchecked" },
  bestPlayers: [3, 4],
  difficulty: 3,
  genres: ["테마·모험", "카드"],
} satisfies GameInfo;
