import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => [
  shared("cards", 2, "개발 카드를 단계별로 따로 섞어 세로로 놓고, 더미 옆에 앞면으로 펼쳐요", { "단계마다": "4장" }),
  shared("nobles", 2, "귀족 타일을 섞어 카드 위쪽에 펼치고, 남은 귀족은 상자에 넣어요", { "귀족 타일": `${n + 1}장` }),
  shared("gems", 2, "보석을 색깔별로 쌓아요. 남는 보석은 상자에 넣어요", { "보석 5색": `${n === 2 ? 4 : n === 3 ? 5 : 7}개씩`, "황금": "5개" }),
  personal("none", 2, "받는 것 없이 빈손으로 시작해요"),
  first("first", 2, "가장 어린 사람이 선 마커를 갖고 먼저 해요"),
]);
