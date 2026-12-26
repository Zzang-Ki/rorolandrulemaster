import type { GameInfo } from "../types";

export default {
  id: "red-room",
  name: "레드 룸",
  players: { min: 2, max: 6 },
  playersSource: { from: "box" },
  time: { min: 15, max: 30 },
  timeSource: { from: "box" },
  bestPlayers: [],
  difficulty: 1,
  genres: ["테마·모험"],
  note: "보드마카 브라더스의 레드룸 기준이에요.",
  description: "방탈출을 소재로 한 국산 게임으로, 한 판에 딱 한 명만 살아남아 승리해요.",
  scoring: "result",
  result: "winner",
  winners: "one",
  resultNote: "한 판에 딱 한 명만 승리해요",
} satisfies GameInfo;
