import type { GameInfo } from "../types";

export default {
  id: "la-vina",
  name: "라 비냐",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "3" },
  time: { min: 30, max: 45 },
  timeSource: { from: "rulebook", page: "3" },
  bestPlayers: [4],
  difficulty: 3,
  weight: 2.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/jwUTVtK10t/la-vina",
  genres: ["카드"],
  description: "포도밭 길을 걸으며 바구니에 포도를 따 담고, 와이너리에 납품해 명성을 쌓는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "명성 점수",
  rulebook: { url: "https://deviramericas.com/wp-content/uploads/2020/02/La-Vi%C3%B1a-Rulebook-ENG.pdf", lang: "en", kind: "pdf", edition: "데비르 아메리카판" },
} satisfies GameInfo;
