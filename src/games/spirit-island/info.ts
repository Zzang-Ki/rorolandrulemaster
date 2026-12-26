import type { GameInfo } from "../types";

export default {
  id: "spirit-island",
  name: "정령섬",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook", page: "3" },
  time: { min: 90, max: 120 },
  timeSource: { from: "rulebook", page: "3" },
  bestPlayers: [2],
  difficulty: 6,
  weight: 4.1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/dqzBAt2yEb/spirit-island",
  genres: ["협력", "전략"],
  description: "섬을 지키는 정령이 되어 저마다 다른 힘으로 개척자들을 함께 몰아내는 묵직한 협력 게임이에요.",
  scoring: "tally",
  result: "coop",
  resultNote: "모두 함께 이기거나 져요",
  rulebook: { url: "https://www.boardmfactory.com/_files/ugd/aa18e6_a8463ec63bec4931a70259959012f4ba.pdf", lang: "ko", kind: "pdf", edition: "2025년 4쇄" },
} satisfies GameInfo;
