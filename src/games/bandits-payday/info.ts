import type { GameInfo } from "../types";

export default {
  id: "bandits-payday",
  name: "도적단의 월급날",
  players: { min: 2, max: 4 },
  playersSource: { from: "rulebook", page: "3" },
  time: { min: 15, max: 30 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 1,
  difficultyEstimated: true,
  infoSource: "https://arca.live/b/boardgame/109213417",
  genres: ["카드", "추리·심리"],
  description: "두 팀으로 나뉘어 한쪽이 나눈 보물 더미를 다른 쪽이 골라 가며, 더 이득인 몫을 가려내는 눈치 싸움이에요.",
  scoring: "result",
  result: "team",
  resultNote: "30코인을 먼저 모은 팀",
} satisfies GameInfo;
