import type { GameInfo } from "../types";

export default {
  id: "great-dalmuti",
  name: "위대한 달무티",
  players: { min: 4, max: 8 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 15, max: 15 },
  timeSource: { from: "korean" },
  bestPlayers: [6, 7],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/wYfzC5bFe7/the-great-dalmuti",
  genres: ["파티", "카드"],
  note: "계급을 바꿔 가며 여러 판을 하면 1시간쯤 걸려요.",
  description: "손에 든 카드를 먼저 털어 내는 순서로 다음 판의 신분이 정해지는, 불공평해서 재미있는 계급 카드 게임이에요.",
  scoring: "live",
  result: "rank",
  resultNote: "카드를 먼저 턴 순서대로 계급이 정해져요. 점수를 쓰는 선택 규칙도 있어요",
  rulebook: { url: "https://media.wizards.com/2015/downloads/ah/great_dalmuti_rules.pdf", lang: "en", kind: "pdf", edition: "1995년판" },
} satisfies GameInfo;
