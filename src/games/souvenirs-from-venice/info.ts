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
  weight: 1.2,
  infoSource: "https://mr-boardgames.com/en/reviews/souvenirs-of-venice-between-memory-and-collection/",
  genres: ["주사위"],
  description: "곤돌라를 타고 베니스를 돌며 기념품을 세 개씩 맞춰 사고, 비행기 시간 전에 공항으로 돌아가는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "세 개씩 맞춘 기념품 점수. 공항에 못 돌아오면 탈락",
} satisfies GameInfo;
