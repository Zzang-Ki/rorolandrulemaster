import type { GameInfo } from "../types";

export default {
  id: "saboteur",
  name: "사보타지 20주년",
  players: { min: 2, max: 12 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [5, 6, 7, 8],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/2yn5qq44tK/saboteur",
  genres: ["추리·심리", "카드"],
  description: "금맥까지 굴을 잇는 광부들 사이에 방해꾼이 숨어 있어, 누가 배신자인지 의심하며 파 내려가는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "3라운드 동안 모은 금덩이",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://blog.amigo-spiele.de/content/ap/rule/02402-GB-AmigoRule.pdf", lang: "en", kind: "pdf", edition: "20주년판, 2024년" },
} satisfies GameInfo;
