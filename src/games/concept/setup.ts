import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf(() => [
  shared("board", 2, "판을 가운데에 펼쳐요"),
  shared("cards", 2, "카드를 섞어 뒷면으로 쌓아요"),
  shared("points", 2, "점수 토큰을 종류별로 판 옆에 모아요. 2점 토큰이 다 떨어지면 게임이 끝나요", { "2점 토큰": "12개" }),
  shared("pieces", 2, "말과 육면체를 보관통에 색깔별로 담아 둬요"),
  personal("none", 2, "받는 것 없이 시작해요"),
  first("first", 2, "나란히 앉은 두 명이 한 팀이 되어 첫 문제를 내요. 나머지가 맞혀요", { "문제 내는 사람": "2명" }),
]);
