import type { GameInfo } from "../types";

export default {
  id: "dokojong",
  name: "도코종",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 20, max: 20 },
  timeSource: { from: "official" },
  bestPlayers: [3, 4],
  difficulty: 2,
  weight: 1.6,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/oNlOhmsI65/dokojong",
  genres: ["추리·심리"],
  description: "다섯 문 중 하나 뒤에 내 개를 숨기고, 남의 개는 어디 있는지 떠보며 찾아내는 눈치 게임이에요.",
  scoring: "result",
  result: "winner",
  winners: "one",
  resultNote: "점수 칩 2개를 먼저 모은 사람이 승리",
} satisfies GameInfo;
