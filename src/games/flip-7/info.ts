import type { GameInfo } from "../types";

export default {
  id: "flip-7",
  name: "플립 7",
  players: { min: 3, max: null },
  playersSource: { from: "rulebook", page: "2" },
  time: { min: 20, max: 20 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [5, 6, 7],
  difficulty: 1,
  weight: 1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/dJdff4as_e/flip-7",
  genres: ["카드", "파티"],
  description: "카드를 한 장씩 뒤집다가 같은 숫자가 나오면 꽝. 멈출지 더 뒤집을지 배짱을 겨루는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "200점을 넘긴 라운드가 끝났을 때 점수",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2025/12/FLIP_7-RULES.pdf", lang: "en", kind: "pdf", edition: "아스모디 캐나다판" },
} satisfies GameInfo;
