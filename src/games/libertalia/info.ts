import type { GameInfo } from "../types";

export default {
  id: "libertalia",
  name: "리버탈리아",
  players: { min: 1, max: 6 },
  playersSource: { from: "official" },
  time: { min: 45, max: 60 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5, 6],
  difficulty: 2,
  genres: ["카드", "추리·심리"],
  note: "신판(Winds of Galecrest) 기준이에요. 2012년 구판이면 박스 표기로 고쳐 주세요.",
} satisfies GameInfo;
