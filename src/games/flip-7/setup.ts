import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf(() => [
  shared("deck", 1, "카드를 아주 잘 섞어요", { "카드": "94장" }, { note: "18명이 넘으면 두 벌을 섞어서 하는 게 좋아요." }),
  shared("score", 1, "점수는 이 앱이 적어요. 먼저 200점이 되면 이겨요", { "목표": "200점" }),
  personal("deal", 1, "딜러가 자기까지 한 장씩 앞면으로 나눠 줘요. 특수 카드가 나오면 바로 처리하고 이어서 나눠요", { "카드": "1장" }),
  first("dealer", 1, "첫 딜러를 정해요. 정하는 방법은 룰북에 없어서 편한 대로 하면 돼요"),
]);
