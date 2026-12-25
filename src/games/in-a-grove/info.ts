import type { GameInfo } from "../types";

export default {
  id: "in-a-grove",
  name: "덤불속",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 2,
  weight: 1.5,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/Kbd6NaceCT/in-a-grove",
  genres: ["추리·심리"],
  note: "새 판본 기준이에요. 옛 판본이면 3~4명이에요.",
  description: "용의자 타일 셋 가운데 두 장만 보고 범인을 짚어 내며, 앞사람의 말이 진짜인지 허풍인지 가려내는 게임이에요.",
  result: "low",
  resultNote: "벌점 칩이 적은 쪽이 유리해요. 세는 방법은 박스 룰북 확인이 필요해요",
} satisfies GameInfo;
