import type { GameInfo } from "../types";

export default {
  id: "decrypto",
  name: "디크립토",
  players: { min: 3, max: 8 },
  playersSource: { from: "rulebook", page: "1" },
  time: { min: 30, max: 30 },
  timeSource: { from: "rulebook", page: "1" },
  bestPlayers: [4, 6],
  difficulty: 2,
  weight: 1.8,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/KO46nnHhKa/decrypto",
  genres: ["단어·연상", "추리·심리", "파티"],
  note: "3명이 하는 규칙은 룰북 12쪽에 있어요.",
  description: "우리 팀만 알아듣게 암호 힌트를 주고, 상대 팀의 암호는 가로채는 단어 추리 게임이에요.",
  scoring: "live",
  result: "team",
  resultNote: "이긴 팀",
  rulebook: { url: "https://www.scorpionmasque.com/sites/scorpionmasque.com/files/decrypto_rules_kr.pdf", lang: "ko", kind: "pdf", edition: "2017년판" },
} satisfies GameInfo;
