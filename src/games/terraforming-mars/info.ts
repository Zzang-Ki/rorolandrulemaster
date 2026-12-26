import type { GameInfo } from "../types";

export default {
  id: "terraforming-mars",
  name: "테라포밍 마스",
  players: { min: 1, max: 5 },
  playersSource: { from: "korean" },
  time: { min: 90, max: 120 },
  timeSource: { from: "korean" },
  bestPlayers: [3],
  difficulty: 5,
  weight: 3.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/DJXkZt9Z_z/terraforming-mars",
  genres: ["전략", "카드"],
  description: "기업을 이끌어 화성의 온도와 산소, 바다를 바꿔 가며 사람이 살 수 있는 별로 만드는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  rulebook: { url: "https://fryxgames.se/wp-content/uploads/2023/04/TMRULESFINAL.pdf", lang: "en", kind: "pdf", edition: "2016년판" },
} satisfies GameInfo;
