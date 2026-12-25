import type { GameInfo } from "../types";

export default {
  id: "the-gang",
  name: "갱스터",
  players: { min: 3, max: 6 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 20, max: 20 },
  timeSource: { from: "unchecked" },
  bestPlayers: [4, 5],
  difficulty: 2,
  genres: ["협력", "카드"],
  note: "텍사스 홀덤을 함께 푸는 The Gang으로 짐작하고 넣었어요. 다른 게임이면 알려 주세요.",
} satisfies GameInfo;
