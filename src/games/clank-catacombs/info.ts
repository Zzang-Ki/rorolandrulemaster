import type { GameInfo } from "../types";

export default {
  id: "clank-catacombs",
  name: "클랭크! 카타콤",
  players: { min: 2, max: 4 },
  playersSource: { from: "korean" },
  time: { min: 45, max: 90 },
  timeSource: { from: "korean" },
  bestPlayers: [3, 4],
  difficulty: 4,
  weight: 2.5,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/riDpYrS7rp/clank-catacombs",
  genres: ["테마·모험", "카드"],
  description: "덱을 키우며 지하묘지를 넓혀 가다가, 소리를 듣고 깨어난 용에게 당하기 전에 보물을 들고 나오는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "점수. 지하에서 쓰러지면 점수 없이 탈락할 수 있어요",
  tieBreak: "동점이면 유물 값이 큰 쪽",
  rulebook: { url: "https://d19y2ttatozxjp.cloudfront.net/pdfs/CLANK_CATACOMBS_Rulebook_and_Token_Reference_Guide.pdf", lang: "en", kind: "pdf", edition: "토큰 참조표 포함" },
} satisfies GameInfo;
