import type { GameInfo } from "../types";

export default {
  id: "insider",
  name: "인사이더",
  players: { min: 4, max: 8 },
  playersSource: { from: "official" },
  time: { min: 15, max: 15 },
  timeSource: { from: "official" },
  bestPlayers: [5, 6, 7],
  difficulty: 1,
  weight: 1.1,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/brgeM6imvW/insider",
  genres: ["단어·연상", "추리·심리", "파티"],
  description: "예, 아니요 질문으로 정답을 맞힌 뒤, 답을 미리 알고 몰래 이끈 한 사람을 찾아내는 게임이에요.",
  scoring: "result",
  result: "team",
  resultNote: "인사이더가 이겼는지 나머지가 이겼는지. 정답을 못 맞히면 모두 패배",
} satisfies GameInfo;
