import type { GameInfo } from "../types";

export default {
  id: "dead-of-winter",
  name: "데드 오브 윈터",
  players: { min: 2, max: 5 },
  playersSource: { from: "korean" },
  time: { min: 60, max: 120 },
  timeSource: { from: "korean" },
  bestPlayers: [4, 5],
  difficulty: 3,
  genres: ["협력", "테마·모험"],
} satisfies GameInfo;
