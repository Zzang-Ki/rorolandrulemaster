import type { GameInfo } from "../types";

export default {
  id: "codenames",
  name: "코드네임",
  players: { min: 2, max: null },
  playersSource: { from: "rulebook", page: "2, 8" },
  time: { min: 15, max: 15 },
  timeSource: { from: "official" },
  bestPlayers: [6, 8],
  difficulty: 1,
  weight: 1.3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/9tB3SAHmND/codenames",
  genres: ["단어·연상", "파티"],
  note: "제대로 된 팀전은 4명부터예요. 2~3명용 변형은 룰북 끝에 있어요.",
  description: "팀장이 단어 하나와 숫자로 힌트를 주면, 팀원들이 25개 단어 속 우리 요원을 찾아내는 팀 게임이에요.",
  scoring: "live",
  result: "team",
  resultNote: "이긴 팀",
  rulebook: { url: "https://filemanager.czechgames.com/storage/files/codenames-2015/rules/codenames-rules-ko.pdf", lang: "ko", kind: "pdf", edition: "2015년 구판" },
} satisfies GameInfo;
