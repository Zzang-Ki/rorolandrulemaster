import type { GameInfo } from "../types";

export default {
  id: "acquire",
  name: "어콰이어",
  players: { min: 2, max: 6 },
  playersSource: { from: "korean" },
  time: { min: 90, max: 90 },
  timeSource: { from: "korean" },
  bestPlayers: [4],
  difficulty: 4,
  weight: 2.5,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/aP8HZHgFF9/acquire",
  genres: ["전략", "경매·경제", "타일 놓기"],
  description: "타일을 놓아 호텔 체인을 키우고 합병시키면서 주식으로 돈을 버는 게임이에요.",
  scoring: "tally",
  result: "high",
  resultNote: "끝났을 때 가진 돈",
  tieBreak: "동점이면 함께 승리",
  rulebook: { url: "https://renegadegamestudios.com/content/File%20Storage%20for%20site/Rulebooks/Acquire/Acquire_RGS_Rulebook_WEB.pdf", lang: "en", kind: "pdf", edition: "2023년판" },
} satisfies GameInfo;
