import type { GameInfo } from "../types";

export default {
  id: "catan",
  name: "카탄의 개척자",
  players: { min: 3, max: 4 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 75, max: 75 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 3,
  weight: 2.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/04ACtDMij8/catan",
  genres: ["전략", "주사위", "경매·경제"],
  note: "5판 기준이에요.",
  description: "주사위로 나온 자원을 모으고 바꿔 가며 길과 마을을 넓혀, 10점을 먼저 채우는 게임이에요.",
  scoring: "live",
  result: "high",
  resultNote: "자기 차례에 10점에 먼저 닿은 사람이 승리",
  rulebook: { url: "https://www.catan.com/sites/default/files/2021-06/catan_base_rules_2020_200707.pdf", lang: "en", kind: "pdf", edition: "5판, 2020년" },
} satisfies GameInfo;
