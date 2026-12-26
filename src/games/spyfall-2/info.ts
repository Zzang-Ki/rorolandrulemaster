import type { GameInfo } from "../types";

export default {
  id: "spyfall-2",
  name: "스파이폴 2",
  players: { min: 3, max: 12 },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 60, max: 60 },
  timeSource: { from: "rulebook", page: "3" },
  bestPlayers: [6, 7, 8],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/TIWUlvyhke/spyfall-2",
  genres: ["추리·심리", "파티"],
  note: "다섯 라운드 기준 1시간이에요. 한 라운드만 하면 훨씬 짧아요.",
  description: "모두가 같은 장소에 있는데 스파이만 그곳이 어딘지 몰라요. 질문을 주고받으며 스파이를 찾아내는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "라운드 점수 합",
  rulebook: { url: "https://hobbyworldint.com/wp-content/uploads/2019/12/SPYFALL2_rules_ENG_curves.pdf", lang: "en", kind: "pdf", edition: "8쪽" },
} satisfies GameInfo;
