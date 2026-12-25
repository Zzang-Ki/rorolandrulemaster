import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => {
  const victory = n === 2 ? 8 : 12;
  return [
    shared("treasure", 3, "재물 카드를 앞면으로 쌓아요. 동은 나눠 주고 남은 것을 모두 써요", { "동": `${60 - 7 * n}장`, "은": "40장", "금": "30장" }),
    shared("victory", 3, "승점 카드를 앞면으로 쌓아요. 남는 카드는 상자에 넣어요", { "사유지": `${victory}장`, "공작령": `${victory}장`, "속주": `${victory}장` }),
    shared("curse", 3, "저주 카드를 쌓아요", { "저주": `${(n - 1) * 10}장` }),
    shared("kingdom", 3, "왕국 카드를 10종류 골라 앞면으로 쌓아요. 정원 같은 승점 카드는 장수가 달라요", { "종류마다": "10장", "승점 왕국 카드": `${victory}장` }, { note: "첫 판에 좋은 조합: 개조, 광산, 대장장이, 마을, 민병대, 상인, 시장, 작업장, 저장고, 해자" }),
    shared("trash", 3, "폐기장을 가까이에 놓아요"),
    personal("deck", 3, "시작 카드를 받아 섞고 뒷면으로 놓아요", { "사유지": "3장", "동": "7장" }),
    personal("hand", 3, "내 카드 더미에서 뽑아요", { "손에 들 카드": "5장" }),
    first("first", 3, "아무나 한 명을 무작위로 정해요. 이어서 또 할 때는 이긴 사람의 왼쪽부터 해요"),
  ];
});
