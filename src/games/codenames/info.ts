import type { GameInfo } from "../types";

export default {
  id: "codenames",
  name: "코드네임",
  players: { min: 2, max: null },
  playersSource: { from: "official" },
  time: { min: 15, max: 15 },
  timeSource: { from: "official" },
  bestPlayers: [6, 8],
  difficulty: 1,
  genres: ["단어·연상", "파티"],
  note: "제대로 된 팀전은 4명부터예요. 2~3명용 변형은 룰북 끝에 있어요.",
} satisfies GameInfo;
