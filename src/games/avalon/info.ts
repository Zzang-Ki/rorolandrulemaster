import type { GameInfo } from "../types";

export default {
  id: "avalon",
  name: "아발론",
  players: { min: 5, max: 10 },
  playersSource: { from: "korean" },
  time: { min: 30, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [7, 8],
  difficulty: 2,
  weight: 1.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/ItF8JsIfpj/the-resistance-avalon",
  genres: ["추리·심리", "파티"],
  description: "아서왕의 충신과 악의 하수인이 섞여 원정대를 보내며 서로의 정체를 의심하는 게임이에요. 탈락하는 사람이 없어요.",
  scoring: "result",
  result: "team",
  resultNote: "선과 악, 어느 편이 이겼는지",
} satisfies GameInfo;
