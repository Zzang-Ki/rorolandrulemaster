import type { GameInfo } from "../types";

export default {
  id: "moon-adventure",
  name: "월면탐험",
  players: { min: 2, max: 5 },
  playersSource: { from: "official" },
  time: { min: 40, max: 40 },
  timeSource: { from: "official" },
  bestPlayers: [4],
  difficulty: 3,
  weight: 2.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/vJksLpXPiH/moon-adventure",
  genres: ["협력", "주사위", "테마·모험"],
  description: "달에 흩어진 보급품을 산소가 떨어지기 전에 함께 모아 돌아오는 협력 게임이에요. 해저탐험과 짝을 이뤄요.",
  scoring: "result",
  result: "coop",
  resultNote: "모두 함께 이기거나 져요. 산소가 떨어지면 패배",
} satisfies GameInfo;
