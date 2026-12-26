import type { GameInfo } from "../types";

export default {
  id: "castle-combo",
  name: "캐슬 콤보",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 25, max: 25 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [3, 4],
  difficulty: 2,
  weight: 1.7,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/kAmt0LZm4U/castle-combo",
  genres: ["카드"],
  description: "성과 마을에서 캐릭터를 한 명씩 데려와 3×3으로 늘어놓고, 서로 맞물리는 점수 조합을 만드는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "캐릭터 9명의 점수 합",
  tieBreak: "동점이면 금화가 많은 쪽",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2025/12/Castle_Combo_rulebook.pdf", lang: "en", kind: "pdf", edition: "2024년판" },
} satisfies GameInfo;
