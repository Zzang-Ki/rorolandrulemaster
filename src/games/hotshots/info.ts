import type { GameInfo } from "../types";

export default {
  id: "hotshots",
  name: "핫샷",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 60, max: 60 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [3, 4],
  difficulty: 3,
  weight: 2.1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/2K5ElLzFYg/hotshots",
  genres: ["협력", "주사위"],
  description: "소방대원이 되어 주사위를 굴려 가며 번지는 산불을 함께 끄는 협력 게임이에요.",
  scoring: "result",
  result: "coop",
  resultNote: "불을 모두 끄면 함께 승리, 캠프나 타일 8장이 타면 함께 패배",
} satisfies GameInfo;
