import type { GameInfo } from "../types";

export default {
  id: "deep-sea-adventure",
  name: "해저탐험",
  players: { min: 2, max: 6 },
  playersSource: { from: "official" },
  time: { min: 30, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5, 6],
  difficulty: 1,
  weight: 1.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/xEmFNJAqz_/deep-sea-adventure",
  genres: ["주사위", "테마·모험"],
  description: "산소를 함께 나눠 쓰는 잠수함에서 보물을 어디까지 욕심낼지 겨루는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "잠수 세 번의 점수 합",
  tieBreak: "동점이면 깊은 곳 보물이 많은 쪽",
} satisfies GameInfo;
