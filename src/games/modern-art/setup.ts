import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => [
  shared("set", 1, "근대 화가 카드와 르네상스 카드 가운데 한 벌을 고르고, 시세 보드를 그 카드에 맞는 면으로 놓아요", { "쓰는 카드": "70장" }),
  shared("deck", 1, "카드를 섞어 나눠 주고, 남은 카드는 시세 보드 옆에 뒷면으로 쌓아요"),
  shared("coins", 1, "나머지 코인은 한쪽에 모아 둬요"),
  personal("hand", 1, "작품 카드를 받아요", { "카드": `${13 - n}장` }),
  personal("money", 1, "가림막과 시작 자금을 받아요. 가진 돈은 게임이 끝날 때까지 비밀이에요", { "시작 자금": "100", "가림막": "1개" }),
  first("first", 1, "가장 어린 사람이 경매봉을 받고 첫 경매를 진행해요"),
]);
