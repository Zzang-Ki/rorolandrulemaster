import type { GameInfo } from "../types";

export default {
  id: "libertalia",
  name: "리버탈리아",
  players: { min: 1, max: 6 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 45, max: 60 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [4, 5, 6],
  difficulty: 3,
  weight: 2.1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/aIWdh-PIcw/libertalia-winds-of-galecrest",
  genres: ["카드", "추리·심리"],
  note: "신판(Winds of Galecrest) 기준이에요. 2012년 구판이면 박스 표기로 고쳐 주세요.",
  description: "모두 같은 선원 카드를 들고 동시에 한 장씩 내며, 누가 무엇을 낼지 읽어 전리품을 챙기는 해적 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "점수 다이얼 점수",
  tieBreak: "동점이면 명성이 높은 쪽",
  rulebook: { url: "https://www.dropbox.com/sh/4ij2wutuvyvfmmw/AADFVDF35NtqsQbsfPFtVyZ8a?dl=0", lang: "en", kind: "folder", edition: "신판" },
} satisfies GameInfo;
