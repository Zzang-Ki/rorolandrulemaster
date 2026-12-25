import type { GameInfo } from "../types";

export default {
  id: "decrypto",
  name: "디크립토",
  players: { min: 3, max: 8 },
  playersSource: { from: "rulebook", page: "표지" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "표지" },
  bestPlayers: [4, 6],
  difficulty: 2,
  genres: ["단어·연상", "추리·심리"],
} satisfies GameInfo;
