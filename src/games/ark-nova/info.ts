import type { GameInfo } from "../types";

export default {
  id: "ark-nova",
  name: "아크 노바",
  players: { min: 1, max: 4 },
  playersSource: { from: "rulebook", page: "3, 20" },
  time: { min: 90, max: 150 },
  timeSource: { from: "official" },
  bestPlayers: [2, 3],
  difficulty: 6,
  weight: 3.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/yKEg3oOK67/ark-nova",
  genres: ["전략", "카드"],
  description: "카드로 동물과 우리를 마련해 현대적인 동물원을 만들고, 보호 활동까지 챙기는 묵직한 전략 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점. 0점 아래로도 내려가요",
  tieBreak: "동점이면 지원한 보호 프로젝트가 많은 쪽",
  rulebook: { url: "https://www.feuerland-spiele.de/fileadmin/game/Arche_Nova/Arche_Nova_Rules_EN_Low_2022_01.pdf", lang: "en", kind: "pdf", edition: "2022년 1.2판" },
} satisfies GameInfo;
