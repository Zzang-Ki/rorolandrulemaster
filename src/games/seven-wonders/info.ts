import type { GameInfo } from "../types";

export default {
  id: "seven-wonders",
  name: "세븐 원더스",
  players: { min: 3, max: 7 },
  playersSource: { from: "official" },
  time: { min: 30, max: 30 },
  timeSource: { from: "official" },
  bestPlayers: [4, 5],
  difficulty: 3,
  weight: 2.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/zFypRlTAI6/7-wonders-second-edition",
  genres: ["전략", "카드"],
  description: "카드를 한 장 고르고 옆으로 넘기기를 되풀이하며, 고대 불가사의 도시를 세 시대에 걸쳐 키우는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점 합",
  tieBreak: "동점이면 돈이 많은 쪽",
  rulebook: { url: "https://cdn.svc.asmodee.net/production-rprod/storage/downloads/games/7wonders/en/sev-en02-rules-1716388903zBEZx.pdf", lang: "en", kind: "pdf", edition: "2020년 2판" },
} satisfies GameInfo;
