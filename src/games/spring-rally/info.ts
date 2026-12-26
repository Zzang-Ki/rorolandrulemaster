import type { GameInfo } from "../types";

export default {
  id: "spring-rally",
  name: "스프링 랠리",
  players: { min: 3, max: 5 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 25, max: 25 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [4],
  difficulty: 2,
  difficultyEstimated: true,
  infoSource: "https://bastardcafe.dk/games/spring-rally/",
  genres: ["카드"],
  note: "독일판 룰북 기준이에요.",
  description: "카드 싸움에서 이기면 차가 나아가고, 지면 태엽을 감아 역전을 노리는 태엽 자동차 경주예요.",
  scoring: "result",
  result: "winner",
  winners: "one",
  resultNote: "점수 없이 결승선을 먼저 지난 사람이 승리",
  rulebook: { url: "https://blog.amigo-spiele.de/content/ap/rule/02150-GB-AmigoRule.pdf", lang: "en", kind: "pdf", edition: "독일판" },
} satisfies GameInfo;
