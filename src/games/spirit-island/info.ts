import type { GameInfo } from "../types";

export default {
  id: "spirit-island",
  name: "정령섬",
  players: { min: 1, max: 4 },
  playersSource: { from: "unchecked" },
  time: { min: 90, max: 120 },
  timeSource: { from: "unchecked" },
  bestPlayers: [2],
  difficulty: 5,
  genres: ["협력", "전략"],
} satisfies GameInfo;
