import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "must-place", group: "진행", watchOut: true, page: 6,
    question: "놓기 싫은 도미노는 버려도 돼요?",
    answer: "아니요, 놓을 수 있으면 손해여도 놓아야 해요.",
    detail: "규칙에 맞게 놓을 자리가 하나도 없을 때만 버려요.",
  },
  {
    id: "size", group: "진행", watchOut: true, page: 6,
    question: "성은 꼭 왕국 한가운데 있어야 해요?",
    answer: "아니요, 다 놓았을 때 시작 타일까지 가로세로 5칸 안이면 돼요.",
    detail: "성이 한가운데면 10점을 주는 \"중앙 왕국\"은 선택 규칙이에요(8쪽).",
  },
  {
    id: "crown", group: "점수", watchOut: true, page: 7,
    question: "왕관이 없는 넓은 땅은 몇 점이에요?",
    answer: "0점이에요. 땅 칸 수에 왕관 수를 곱하거든요.",
  },

  // ── 진행 ──
  {
    id: "connect", group: "진행", page: 6,
    question: "도미노의 두 칸이 모두 같은 땅과 붙어야 해요?",
    answer: "아니요, 한쪽 칸만 같은 땅과 변으로 붙으면 돼요.",
    detail: "꼭짓점끼리 닿는 건 안 돼요. 시작 타일에는 어떤 땅이든 붙일 수 있어요.",
  },
  {
    id: "order", group: "진행", page: 6,
    question: "다음 차례 순서는 어떻게 정해요?",
    answer: "도미노 줄에서 내 왕이 놓인 순서대로예요. 상자와 가까운 쪽이 먼저예요.",
    detail: "숫자가 작은 도미노를 고르면 다음에 먼저 골라요.",
  },
  {
    id: "place-first", group: "진행", page: 7,
    question: "새 도미노를 먼저 고르고 놓아도 돼요?",
    answer: "아니요, 가진 도미노를 먼저 놓고 나서 새 도미노를 골라요.",
  },

  // ── 점수 ──
  {
    id: "same-land", group: "점수", page: 7,
    question: "떨어져 있는 같은 땅은 합쳐서 계산해요?",
    answer: "아니요, 떨어져 있으면 따로 계산해서 더해요.",
  },
  {
    id: "bonus", group: "점수", page: 8,
    question: "도미노를 버렸으면 보너스 점수도 못 받아요?",
    answer: "\"조화\" 5점은 못 받지만, \"중앙 왕국\" 10점은 받을 수 있어요.",
    detail: "조화는 하나도 안 버리고 왕국을 다 채워야 해요. 둘 다 선택 규칙이라 하기 전에 정해요.",
  },

  // ── 종료 ──
  {
    id: "last", group: "종료", page: 7,
    question: "마지막 줄에서는 뭘 해요?",
    answer: "고르기 없이 가진 도미노를 놓기만 하고 끝나요.",
  },
  {
    id: "tie", group: "종료", page: 7,
    question: "점수가 같으면 누가 이겨요?",
    answer: "가장 넓은 땅을 가진 사람이 이겨요.",
    detail: "그것도 같으면 왕관이 많은 사람, 그래도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "three", group: "특수 상황", page: 6,
    question: "세 명이면 남는 도미노는요?",
    answer: "아무도 고르지 않은 하나는 버려요.",
  },
  {
    id: "two", group: "특수 상황", page: 8,
    question: "두 명이면 뭐가 달라요?",
    answer: "왕을 두 개씩 쓰고 가로세로 7칸 왕국을 만들어요.",
    detail: "놓기와 고르기를 왕마다 한 번씩, 한 라운드에 두 번 해요.",
  },
];
