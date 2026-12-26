import type { GameInfo } from "../types";

export default {
  id: "dominion",
  name: "도미니언",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "3" },
  time: { min: 30, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [2, 3],
  difficulty: 3,
  weight: 2.2,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/-cTOHSJ_5M/dominion-second-edition",
  genres: ["카드", "전략"],
  note: "룰북 9쪽에 5~6명이 하는 방법도 있어요.",
  description: "카드를 사서 내 덱을 강하게 만들고, 마지막에 영토 점수가 가장 많으면 이기는 덱 빌딩 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "승점 카드 합",
  tieBreak: "동점이면 차례를 적게 한 쪽",
  rulebook: { url: "https://www.riograndegames.com/wp-content/uploads/2016/09/Dominion2E.pdf", lang: "en", kind: "pdf", edition: "2판" },
} satisfies GameInfo;
