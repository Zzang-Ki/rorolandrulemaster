import type { GameInfo } from "../types";

export default {
  id: "scout",
  name: "스카우트",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 1,
  weight: 1.4,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/3QE76TzanS/scout",
  genres: ["카드"],
  description: "받은 카드의 순서를 바꾸지 못한 채, 더 센 조합을 내거나 남의 카드를 데려와 손을 터는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "사람 수만큼 라운드를 한 점수 합. 0점 아래로도 내려가요",
} satisfies GameInfo;
