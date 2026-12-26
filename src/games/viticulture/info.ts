import type { GameInfo } from "../types";

export default {
  id: "viticulture",
  name: "비티컬처 에센셜 에디션",
  players: { min: 1, max: 6 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 45, max: 90 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [3, 4],
  difficulty: 4,
  weight: 2.9,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/GxBPgi0rT3/viticulture-essential-edition",
  genres: ["전략"],
  description: "계절마다 일꾼을 보내 포도를 심고 와인을 빚어, 토스카나의 작은 포도밭을 키우는 게임이에요.",
  scoring: "result",
  result: "high",
  resultNote: "승점",
  rulebook: { url: "https://www.dropbox.com/sh/bpe1a3sfu73i34d/AABgk4UQuOSVnn1g4XmAPml_a?dl=0", lang: "en", kind: "folder", edition: "에센셜 에디션 2판" },
} satisfies GameInfo;
