import type { GameInfo } from "../types";

export default {
  id: "acquire",
  name: "어콰이어",
  players: { min: 2, max: 6 },
  playersSource: { from: "unchecked" },
  time: { min: 60, max: 90 },
  timeSource: { from: "unchecked" },
  bestPlayers: [4],
  difficulty: 3,
  genres: ["경매·경제", "타일 놓기"],
} satisfies GameInfo;
