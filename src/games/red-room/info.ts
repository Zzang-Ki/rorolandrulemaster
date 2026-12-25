import type { GameInfo } from "../types";

export default {
  id: "red-room",
  name: "레드 룸",
  players: null,
  playersSource: { from: "unchecked" },
  time: null,
  timeSource: { from: "unchecked" },
  bestPlayers: [],
  difficulty: null,
  genres: ["추리·심리", "협력"],
  note: "모래시계로 푸는 방탈출 게임(보드마카 브라더스)으로 짐작하고 넣었어요. 다른 게임이면 알려 주세요.",
} satisfies GameInfo;
