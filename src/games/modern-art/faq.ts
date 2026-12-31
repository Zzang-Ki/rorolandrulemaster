import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "fifth", group: "진행", watchOut: true, page: 3,
    question: "다섯 번째 그림도 경매해요?",
    answer: "아니요, 나오는 순간 시즌이 끝나요. 하지만 그림 수에는 들어가요.",
    detail: "더블 경매의 두 번째 카드가 다섯 번째면 두 장 모두 팔지 않아요.",
  },
  {
    id: "fist-tie", group: "특수 상황", watchOut: true, page: 2,
    question: "주먹 경매에서 같은 금액이 가장 높으면요?",
    answer: "경매 진행자가 끼어 있으면 진행자, 아니면 진행자에서 시계 방향으로 가까운 사람이 가져가요.",
  },
  {
    id: "double-other", group: "특수 상황", watchOut: true, page: 3,
    question: "더블 경매에서 다른 사람이 두 번째 카드를 내면 돈은 누가 받아요?",
    answer: "두 번째 카드를 낸 사람이 전부 받아요. 나누지 않아요.",
    detail: "그 사람이 새 진행자가 되고, 경매 방식도 두 번째 카드를 따라요.",
  },
  {
    id: "rank-tie", group: "점수", watchOut: true, page: 4,
    question: "그림 수가 같은 화가가 둘이면 순위는요?",
    answer: "시세 보드에서 더 왼쪽에 있는 화가가 앞서요.",
  },
  {
    id: "old-value", group: "점수", watchOut: true, page: 4,
    question: "지난 시즌에 비쌌던 화가가 이번에 4위면 얼마예요?",
    answer: "한 푼도 못 받아요. 이번 시즌 3위 안에 든 화가만 값이 있어요.",
    detail: "3위 안에 들면 지난 시즌의 시세까지 모두 더한 값에 팔아요.",
    example: "첫 시즌 3위로 10, 두 번째 시즌 1위로 30이면 한 장에 40이에요.",
  },

  // ── 진행 ──
  {
    id: "own-win", group: "진행", page: 2,
    question: "내가 내놓은 그림을 내가 사면 돈은 누구에게 내요?",
    answer: "은행에 내요.",
  },
  {
    id: "over-bid", group: "진행", page: 2,
    question: "가진 돈보다 높게 불러도 돼요?",
    answer: "아니요, 지금 가진 돈 안에서만 부를 수 있어요.",
    detail: "정찰가를 정할 때도 마찬가지예요. 입찰은 1부터 해요.",
  },
  {
    id: "double-next", group: "진행", page: 3,
    question: "더블 경매가 끝나면 다음은 누구 차례예요?",
    answer: "두 번째 카드를 낸 사람의 왼쪽이에요. 사이에 있던 사람은 차례를 건너뛰어요.",
  },
  {
    id: "keep-art", group: "진행", page: 4,
    question: "산 그림을 다음 시즌까지 갖고 있어도 돼요?",
    answer: "아니요, 시즌이 끝나면 모두 팔아요. 값이 없는 그림도 버려요.",
    detail: "손에 든 카드는 버리지 않고 다음 시즌에 써요.",
  },

  // ── 종료 ──
  {
    id: "last", group: "종료", page: 5,
    question: "네 번째 시즌에 모두 카드가 떨어지면요?",
    answer: "마지막 카드가 나온 순간 끝나요. 그 카드는 팔지 않지만 그림 수에는 넣어요.",
  },

  // ── 특수 상황 ──
  {
    id: "no-bid", group: "특수 상황", page: 2,
    question: "아무도 안 사면 그림은 어떻게 돼요?",
    answer: "경매 진행자가 공짜로 가져가요. 정찰가 경매는 진행자가 그 값을 내고 사요.",
  },
  {
    id: "double-none", group: "특수 상황", page: 3,
    question: "아무도 두 번째 카드를 안 내면요?",
    answer: "처음 카드를 낸 사람이 그 그림을 공짜로 가져가요.",
    detail: "두 번째 카드는 같은 화가의 그림이고 더블 경매가 아니어야 해요. 낼 수 있어도 안 내도 돼요.",
  },
  {
    id: "no-card", group: "특수 상황", page: 4,
    question: "손에 카드가 없으면 어떻게 해요?",
    answer: "그림을 내놓는 차례는 건너뛰지만, 다른 사람의 경매에는 참여해요.",
    detail: "시즌 중간에는 카드를 새로 받지 않아요.",
  },
];
