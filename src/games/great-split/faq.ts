import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "sell", group: "진행", watchOut: true, page: 7,
    question: "쓸모없는 카드는 어떻게 해요?",
    answer: "뒷면으로 놓아 팔고, 금화나 명성을 한 칸 올려요.",
    detail: "판 카드도 버리는 게 아니라 다음 라운드에 다시 손으로 가져와요.",
  },
  {
    id: "gem", group: "점수", watchOut: true, page: 10,
    question: "보석 점수는 많은 쪽으로 계산해요?",
    answer: "아니요, 두 보석 트랙 가운데 낮은 쪽의 두 배예요.",
    example: "토파즈 10, 에메랄드 8이면 8 × 2 = 16점이에요. 7로 같아도 하나만 계산해 14점이에요.",
  },
  {
    id: "contract", group: "점수", watchOut: true, page: 10,
    question: "계약이 많은데 인장이 없으면요?",
    answer: "0점이에요. 계약 수에 인장 트랙의 값을 곱하거든요.",
  },
  {
    id: "splitter", group: "진행", watchOut: true, page: 6,
    question: "나누기 카드는 카드를 가르는 데만 써요?",
    answer: "아니요, 라운드마다 원하는 트랙을 한 칸 올려 줘요.",
    detail: "인장 트랙도 돼요. 손에 든 카드와 함께 꼭 한 장으로 내요.",
  },

  // ── 진행 ──
  {
    id: "uneven", group: "진행", page: 4,
    question: "두 묶음의 장수가 달라도 돼요?",
    answer: "네, 장수가 달라도 괜찮아요.",
  },
  {
    id: "hand-size", group: "진행", page: 4,
    question: "카드가 최대 장수보다 많으면 언제 버려요?",
    answer: "새 카드를 받은 다음, 나누기 전에 버려요.",
    detail: "나누기 카드는 빼고 세요. 장수가 모자라도 새로 받는 건 한 장뿐이에요.",
  },
  {
    id: "order", group: "진행", page: 6,
    question: "카드 효과는 순서대로 써야 해요?",
    answer: "원하는 순서로 한 장씩 써요.",
    detail: "특별 칸을 지나면 그 효과를 바로 써요. 금화 트랙의 두 칸 보너스는 한 트랙에 몰아 쓰고, 금화 트랙에는 못 써요(7쪽).",
  },
  {
    id: "seals", group: "진행", page: 6,
    question: "인장 그림이 두 개면 같은 트랙에 써야 해요?",
    answer: "아니요, 같은 트랙에 써도 되고 나눠 써도 돼요.",
  },
  {
    id: "gold-split", group: "진행", page: 7,
    question: "금화 트랙의 화살표 보너스 두 칸을 나눠 써도 돼요?",
    answer: "아니요, 한 트랙에 두 칸을 모두 써요.",
  },

  // ── 점수 ──
  {
    id: "market", group: "점수", page: 8,
    question: "예술품 시장 값은 언제 올라요?",
    answer: "라운드마다 카드를 모두 쓴 다음에 올라요.",
    detail: "그다음에 점수를 계산하니까 이번 라운드에 오른 값까지 들어가요.",
  },
  {
    id: "mid-score", group: "점수", page: 9,
    question: "점수 계산은 끝날 때만 해요?",
    answer: "아니요, 3라운드와 4라운드가 끝난 다음에도 해요.",
    detail: "줄 위에 놓인 점수 토큰 두 개만큼 계산해요. 계약 점수는 마지막에만 받아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 9,
    question: "점수가 같으면 누가 이겨요?",
    answer: "함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "two", group: "특수 상황", page: 12,
    question: "두 명이면 뭐가 달라요?",
    answer: "라운드마다 카드를 두 장 받아요. 이번 단계에서 한 장, 앞 단계에서 한 장이에요.",
    detail: "최대 장수는 그대로라 버리는 카드가 많아져요.",
  },
];
