import type { GameInfo } from "../types";

export default {
  id: "souvenirs-from-venice",
  name: "베니스의 기념품",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 30, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [4],
  difficulty: 1,
  genres: ["주사위", "타일 놓기"],
} satisfies GameInfo;
