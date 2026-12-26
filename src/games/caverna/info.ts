import type { GameInfo } from "../types";

export default {
  id: "caverna",
  name: "카베르나",
  players: { min: 1, max: 7 },
  playersSource: { from: "rulebook", page: "1, 2" },
  time: { min: 30, max: 30, perPlayer: true },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [2, 3, 4],
  difficulty: 6,
  weight: 3.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/jceSZ66IWW/caverna-the-cave-farmers",
  genres: ["전략"],
  description: "드워프 가족이 되어 산을 파고 숲을 일구며, 일꾼을 보내 동굴 농장을 키우는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://www.lookout-spiele.de/upload/en_caverna.html_Rules_Caverna_EN.pdf", lang: "en", kind: "pdf", edition: "본책, 부록 별도" },
} satisfies GameInfo;
