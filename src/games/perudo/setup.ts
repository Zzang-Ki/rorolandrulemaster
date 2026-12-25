import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf(() => [
  shared("bag", 1, "가운데에 주머니를 놓아요. 잃은 주사위를 여기에 넣어요"),
  personal("dice", 1, "컵과 같은 색 주사위를 받아요", { "컵": "1개", "주사위": "5개" }),
  first("first", 1, "큰부리새를 가장 최근에 본 사람부터 해요"),
]);
