import type { GameInfo } from "../types";

export default {
  id: "red-room",
  name: "레드 룸",
  players: null,
  playersSource: { from: "unchecked" },
  time: null,
  timeSource: { from: "unchecked" },
  bestPlayers: [],
  difficulty: 2,
  difficultyEstimated: true,
  infoSource: "https://tumblbug.com/redroom/community/creator",
  genres: ["테마·모험"],
  note: "보드마카 브라더스의 레드룸으로 짐작하고 넣었어요. 다른 게임이면 알려 주세요.",
  description: "방탈출을 소재로 한 국산 게임으로, 마지막 한 명만 살아남는다고 소개돼 있어요.",
  result: "rank",
  resultNote: "소개 문구에 한 명만 살아남는다고 나와요. 자세한 방식은 박스 룰북 확인이 필요해요",
} satisfies GameInfo;
