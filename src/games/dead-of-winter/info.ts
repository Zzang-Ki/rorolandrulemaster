import type { GameInfo } from "../types";

export default {
  id: "dead-of-winter",
  name: "데드 오브 윈터",
  players: { min: 2, max: 5 },
  playersSource: { from: "rulebook", page: "2, 15" },
  time: { min: 45, max: 210 },
  timeSource: { from: "rulebook", page: "2" },
  bestPlayers: [4, 5],
  difficulty: 5,
  weight: 3,
  infoSource: "https://www.boardgameoracle.com/boardgame/price/8xe7b92kSn/dead-of-winter-a-crossroads-game",
  genres: ["협력", "테마·모험", "추리·심리"],
  note: "고른 공동 목표에 따라 45분부터 3시간 반까지 걸려요.",
  description: "좀비로 가득한 겨울을 함께 버티면서 저마다 숨긴 목표도 이뤄야 하는 생존 게임이에요. 배신자가 있을 수도 있어요.",
  scoring: "result",
  result: "winner",
  winners: "any",
  resultNote: "비밀 목표를 이룬 사람만 각자 승리. 여러 명이 이기거나 모두 질 수 있어요",
  rulebook: { url: "https://media.plaidhatgames.com/old_images/games/dead-of-winter/rules.pdf", lang: "en", kind: "pdf", edition: "2014년판" },
} satisfies GameInfo;
