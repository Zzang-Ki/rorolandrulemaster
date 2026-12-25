import { first, personal, shared, setupOf } from "../kit/setup";

const SETS = 5;

export const setup = setupOf((n) => [
  shared("photos", 1, "사진 카드를 섞어 가로 4장, 세로 4장으로 펼쳐요. 나머지는 더미로 옆에 둬요", { "펼치는 사진": "16장" }),
  shared("letters", 1, "문자와 숫자 토큰을 바깥에 놓아 A1부터 D4까지 자리를 만들어요"),
  shared("bag", 1, "좌표 토큰을 주머니에 넣어 섞어요", { "좌표 토큰": "48개" }),
  n < SETS && shared("spare", 1, "남는 재료 세트는 가장 나이 많은 사람의 오른쪽에 둬요. 라운드마다 함께 돌려 써요", { "남는 세트": `${SETS - n}개` }),
  personal("set", 1, "재료 세트를 받아요", { "재료 세트": "1개" }),
  personal("sheet", 1, "점수지와 펜을 받고, 다른 사람들의 이름을 적어요", { "점수지": "1장" }),
  first("first", 1, "선은 없어요. 모두 함께 만들고, 재료 세트를 돌려 가며 다섯 라운드를 해요", { "라운드": "5번" }),
]);
