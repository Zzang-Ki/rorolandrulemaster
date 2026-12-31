import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "order", group: "진행", watchOut: true, page: 13,
    question: "차례는 시계 방향이에요?",
    answer: "아니요, 언제나 줄 맨 뒤에 있는 말의 차례예요.",
    detail: "앞사람들이 멀리 갔으면 한 사람이 잇따라 여러 번 할 수도 있어요.",
  },
  {
    id: "move", group: "진행", watchOut: true, page: 14,
    question: "같은 칸의 다른 자리로 옮겨도 이동이에요?",
    answer: "아니요, 앞쪽의 다른 칸으로 가야 해요. 차례마다 꼭 움직여요.",
    detail: "한 칸에는 말이 두 개까지예요. 몇 칸을 갈지는 마음대로고 출구까지 가도 돼요.",
  },
  {
    id: "whole-basket", group: "진행", watchOut: true, page: 16,
    question: "바구니의 포도를 조금만 배달해도 돼요?",
    answer: "아니요, 바구니 하나를 통째로 배달해요.",
    detail: "두 바구니를 합쳐 한 번에 배달할 수도 없어요. 대신 두 번까지 따로 배달할 수 있어요.",
  },
  {
    id: "coupage", group: "진행", watchOut: true, page: 16,
    question: "섞은 와인을 만드는 곳에 원하는 품종만 배달해도 돼요?",
    answer: "아니요, 적어도 두 품종이 섞여야 해요.",
    detail: "원하는 품종의 값이 나머지를 합친 것과 같거나 커야 해요. 한 품종만 받는 곳에는 섞어서 낼 수 없어요.",
  },

  // ── 진행 ──
  {
    id: "take-when", group: "진행", page: 14,
    question: "포도는 움직이기 전에 따요, 다음에 따요?",
    answer: "둘 다 돼요. 움직이기 전이나 다음 가운데 한 번만 따요.",
    detail: "위에 다른 카드가 없는 카드만 가져와요. 가져온 카드는 바구니에 넣지 않고 버려도 돼요.",
  },
  {
    id: "tools-max", group: "진행", page: 14,
    question: "도구가 이미 두 개인데 또 얻으면요?",
    answer: "세 개 가운데 하나를 골라 돌려놓아요.",
  },
  {
    id: "move-basket", group: "진행", page: 15,
    question: "포도를 다른 바구니로 옮겨도 돼요?",
    answer: "한 바구니를 통째로 옮길 때만, 자리가 충분하면 돼요.",
  },
  {
    id: "basket-buy", group: "진행", page: 18,
    question: "바구니를 바꿀 때 값을 다 내요?",
    answer: "아니요, 빈 바구니를 내놓고 값의 차이만 내요.",
    detail: "내놓은 바구니는 게임에서 빠져요. 바구니는 늘 두 개까지예요.",
  },
  {
    id: "next-round", group: "진행", page: 19,
    question: "다음 라운드의 순서는요?",
    answer: "먼저 나온 사람이 맨 뒤에 서서 가장 먼저 해요.",
  },

  // ── 점수 ──
  {
    id: "half", group: "점수", page: 18,
    question: "×0.5인데 포도 값이 홀수면요?",
    answer: "버림해요.",
    example: "협동조합에 15를 배달하면 7점이에요.",
  },

  // ── 종료 ──
  {
    id: "end", group: "종료", page: 22,
    question: "마지막 통 토큰을 쓰면 바로 끝나요?",
    answer: "아니요, 다른 사람들이 모두 포도밭을 나올 때까지 하고 끝나요.",
  },
  {
    id: "tie", group: "종료", page: 22,
    question: "명성이 같으면 누가 이겨요?",
    answer: "마지막 라운드에 포도밭을 먼저 나온 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "wild-full", group: "특수 상황", page: 15,
    question: "만능 포도는 몇 개까지 가져요?",
    answer: "제한이 없고 바구니 자리도 차지하지 않아요.",
    detail: "출구에 가장 먼저 닿은 사람이 받아요. 배달할 때 1점짜리 원하는 품종으로 써요(16쪽).",
  },
  {
    id: "tools-two", group: "특수 상황", page: 21,
    question: "한 차례에 도구를 두 개 써도 돼요?",
    answer: "네, 다른 도구 두 개면 효과를 합쳐서 써요.",
    detail: "전정칼과 가위를 함께 쓰면 두 장을 가져오고, 첫 장은 덮여 있어도 돼요. 장화를 써도 앞으로 가기는 해야 해요(20쪽).",
  },
  {
    id: "last-slot", group: "특수 상황", page: 18,
    question: "와이너리 카드에 쌓인 명성 토큰은 누가 가져요?",
    answer: "마지막 배달 칸을 채운 사람이 가져요.",
  },
];
