import type { GameInfo } from "../types";

export default {
  id: "eldritch-horror",
  name: "엘드리치 호러",
  players: { min: 1, max: 8 },
  playersSource: { from: "korean" },
  time: { min: 120, max: 240 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 4,
  genres: ["협력", "테마·모험"],
} satisfies GameInfo;
