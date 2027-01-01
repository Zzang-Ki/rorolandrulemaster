import type { GameInfo } from "../types";

export default {
  id: "crazy-time",
  name: "크레이지 타임",
  players: { min: 3, max: 14 },
  playersSource: { from: "korean" },
  time: { min: 30, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [],
  difficulty: 2,
  weight: 1.6,
  infoSource: "https://boardgamematcher.com/game/crazy-time",
  genres: ["파티", "카드"],
  note: "8명부터는 두 명씩 팀을 지어요.",
  description: "카드에 적힌 시간에 맞춰 빠르게 외치고 움직이다가 헷갈리면 지는, 순발력으로 웃기는 파티 게임이에요.",
  scoring: "live",
  result: "high",
  teamsFrom: 8,
  resultNote: "얻은 시간의 합에서 네 번째 경기 벌점을 뺀 값",
  tieBreak: "동점이면 네 번째 경기 벌점이 적은 쪽",
} satisfies GameInfo;
