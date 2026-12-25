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
  genres: ["카드"],
  note: "독일판 룰북 기준이에요.",
} satisfies GameInfo;
