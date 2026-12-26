import type { GameInfo } from "../types";

export default {
  id: "wingspan",
  name: "윙스팬",
  players: { min: 1, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 40, max: 70 },
  timeSource: { from: "korean" },
  bestPlayers: [3],
  difficulty: 4,
  weight: 2.5,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/1cF2LLZC_o/wingspan",
  genres: ["전략", "카드"],
  description: "서식지에 새 카드를 모으고 새들의 능력을 이어 가며, 가장 멋진 보호구역을 꾸미는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점",
  tieBreak: "동점이면 남은 먹이 토큰이 많은 쪽",
  rulebook: { url: "https://www.dropbox.com/scl/fo/cfbnrvnwwms1fz7589byc/AI8I9LEYzDESkEkm_s3FhSo?rlkey=cykjw2zk47cehkebrl3a5wl7b&dl=0", lang: "en", kind: "folder", edition: "본책과 부록" },
} satisfies GameInfo;
