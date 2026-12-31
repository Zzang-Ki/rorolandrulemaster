import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "oust", group: "진행", watchOut: true, page: 2,
    question: "다른 사람이 있는 장소는 못 써요?",
    answer: "쓸 수 있어요. 거기 있는 정착민보다 1개 더 놓으면 돼요.",
    detail: "밀려난 정착민은 주인의 개인 판으로 돌아가요. 이때는 장소에 적힌 수가 아니라 놓여 있던 수를 기준으로 세요.",
  },
  {
    id: "own", group: "진행", watchOut: true, page: 1,
    question: "내 정착민이 이미 있는 장소를 또 쓸 수 있어요?",
    answer: "아니요, 내 정착민이 있는 곳은 고를 수 없어요.",
    detail: "탐험 타일이 덮여 있는 장소도 못 써요. 내 정착민을 되찾으려면 쉬기를 해요.",
  },
  {
    id: "fort-both", group: "진행", watchOut: true, page: 3,
    question: "요새에서는 보너스 타일과 점수 카드 가운데 하나만 가져와요?",
    answer: "둘 다 해도 되고 하나만 해도 돼요.",
    detail: "점수 카드는 아래에 그려진 상품을 내야 가져와요.",
  },
  {
    id: "limit", group: "진행", watchOut: true, page: 2,
    question: "상품을 10개 넘게 받아도 돼요?",
    answer: "네, 차례가 끝날 때만 10개로 맞추면 돼요.",
    detail: "넘은 만큼 원하는 색을 골라 돌려놓아요.",
  },

  // ── 진행 ──
  {
    id: "rest", group: "진행", page: 2,
    question: "쉬기를 하면 정착민을 몇 개만 데려와도 돼요?",
    answer: "아니요, 게임판에 있는 내 정착민을 전부 데려와요.",
  },
  {
    id: "help", group: "진행", page: 3,
    question: "필요한 정착민을 줄여 주는 카드가 여러 장이면 0개도 돼요?",
    answer: "줄이는 수는 더해지지만 적어도 1개는 놓아야 해요.",
  },
  {
    id: "trade", group: "진행", page: 3,
    question: "교환 장소에서는 한 번만 바꿔요?",
    answer: "원하는 만큼 되풀이해도 돼요. 적어도 한 번은 해야 해요.",
  },
  {
    id: "upgrade-same", group: "진행", page: 3,
    question: "올리기로 같은 상품을 여러 번 올려도 돼요?",
    answer: "네, 한 개에 몰아서 올려도 돼요.",
  },
  {
    id: "bonus-max", group: "진행", page: 3,
    question: "보너스 타일은 몇 개까지 가져요?",
    answer: "3개까지예요. 다 차면 더 가져올 수 없어요.",
  },

  // ── 점수 ──
  {
    id: "bonus-reserve", group: "점수", page: 3,
    question: "정착민으로 점수를 받는 보너스 타일은 예비도 세요?",
    answer: "아니요, 개인 판과 게임판에 있는 정착민만 세요.",
  },

  // ── 종료 ──
  {
    id: "end-round", group: "종료", page: 2,
    question: "언제 끝나요?",
    answer: "누가 점수 카드 8장째를 가져간 라운드까지 하고 끝나요.",
  },
  {
    id: "tie", group: "종료", page: 2,
    question: "점수가 같으면 누가 이겨요?",
    answer: "동점인 사람 가운데 마지막에 차례를 한 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "tool", group: "특수 상황", page: 3,
    question: "도구 카드로 받는 상품은 언제 받아요?",
    answer: "그 장소의 행동을 하기 전에 바로 받아요.",
    detail: "그래서 받은 상품을 이번 행동에 바로 써도 돼요. 같은 표시의 카드가 여러 장이면 장마다 받아요.",
  },
  {
    id: "explore", group: "특수 상황", page: 3,
    question: "탐험 타일을 가져간 자리는 누가 써요?",
    answer: "그때부터 모두가 쓸 수 있어요.",
  },
  {
    id: "no-reserve", group: "특수 상황", page: 3,
    question: "예비 정착민이 없는데 정착민을 주는 카드를 가져와도 돼요?",
    answer: "카드는 가져올 수 있지만 정착민은 못 받아요.",
  },
];
