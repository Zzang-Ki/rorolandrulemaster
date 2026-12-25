import type { GameInfo } from "../types";

export default {
  id: "modern-art",
  name: "모던 아트",
  players: { min: 3, max: 5 },
  playersSource: { from: "rulebook" },
  time: { min: 45, max: 45 },
  timeSource: { from: "unchecked" },
  bestPlayers: [4, 5],
  difficulty: 2,
  genres: ["경매·경제", "카드"],
} satisfies GameInfo;
