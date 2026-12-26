import type { GameInfo } from "../types";

export default {
  id: "in-a-grove",
  name: "덤불속",
  players: { min: 3, max: 4 },
  playersSource: { from: "box" },
  time: { min: 20, max: 20 },
  timeSource: { from: "box" },
  bestPlayers: [3, 4],
  difficulty: 1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/Kbd6NaceCT/in-a-grove",
  genres: ["추리·심리"],
  note: "3~4명이 하는 옛 판본 기준이에요.",
  description: "용의자 타일 셋 가운데 두 장만 보고 범인을 짚어 내며, 앞사람의 말이 진짜인지 허풍인지 가려내는 게임이에요.",
  scoring: "result",
  result: "loser",
  resultNote: "한 명이 지면 게임이 끝나요. 순위까지 가리려면 나머지는 가진 칩이 적을수록 위예요",
  tieBreak: "순위를 가릴 때 동점이면 마지막 사건에서 먼저 칩을 놓은 쪽",
} satisfies GameInfo;
