import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "limit", group: "진행", watchOut: true, page: 2,
    question: "캐러밴에 향신료를 10개 넘게 받아도 돼요?",
    answer: "네, 차례가 끝날 때만 10개로 맞추면 돼요.",
    detail: "넘은 만큼 원하는 색을 골라 돌려놓아요.",
  },
  {
    id: "trade-many", group: "진행", watchOut: true, page: 2,
    question: "교환 카드는 한 번만 바꿀 수 있어요?",
    answer: "아니요, 낼 향신료가 있는 만큼 몇 번이든 이어서 바꿔요.",
    example: "노랑 2개를 초록 1개로 바꾸는 카드라면, 노랑 6개로 초록 3개까지 받을 수 있어요.",
  },
  {
    id: "end-round", group: "종료", watchOut: true, page: 2,
    question: "마지막 점수 카드를 가져가면 바로 끝나요?",
    answer: "아니요, 그 라운드를 끝까지 하고 끝나요.",
    detail: "네다섯 명이면 5장째, 두세 명이면 6장째를 누가 가져간 라운드가 마지막이에요.",
  },

  // ── 진행 ──
  {
    id: "upgrade-same", group: "진행", page: 2,
    question: "올리기 카드로 같은 향신료를 두 번 올려도 돼요?",
    answer: "네, 한 개를 두 단계 올려도 되고 두 개를 한 단계씩 올려도 돼요.",
    detail: "꼭 다 쓰지 않아도 돼요.",
  },
  {
    id: "acquire-pay", group: "진행", page: 2,
    question: "상인 카드를 가져올 때 아무 색이나 내도 돼요?",
    answer: "네, 가져올 카드의 왼쪽 카드마다 아무 향신료나 1개씩 올려요.",
    detail: "맨 왼쪽 카드는 공짜예요.",
  },
  {
    id: "acquire-cubes", group: "진행", page: 2,
    question: "가져온 상인 카드 위에 있던 향신료는 누구 거예요?",
    answer: "카드를 가져온 사람이 함께 가져요.",
  },
  {
    id: "rest", group: "진행", page: 2,
    question: "쉬기를 하면 낸 카드 중에 골라서 가져와요?",
    answer: "낸 카드를 전부 손으로 가져와요.",
  },

  // ── 점수 ──
  {
    id: "coins", group: "점수", page: 2,
    question: "금화가 다 떨어지면 맨 왼쪽 점수 카드에는 아무것도 없어요?",
    answer: "은화 더미를 맨 왼쪽 카드 위로 옮겨요.",
    detail: "그다음부터는 맨 왼쪽 카드를 가져갈 때 은화를 받아요.",
  },
  {
    id: "left-cubes", group: "점수", page: 2,
    question: "끝났을 때 남은 향신료도 점수예요?",
    answer: "노란색만 빼고 1개에 1점이에요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 2,
    question: "점수가 같으면 누가 이겨요?",
    answer: "마지막에 차례를 한 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "supply", group: "특수 상황", page: 2,
    question: "향신료 큐브가 모자라면 못 받아요?",
    answer: "아니요, 큐브 수에는 제한이 없으니 다른 물건으로 대신해요.",
  },
];
