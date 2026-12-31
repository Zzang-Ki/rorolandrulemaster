import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "take-two", group: "진행", watchOut: true, page: 2,
    question: "같은 색 보석 2개는 언제든 가져와요?",
    answer: "아니요, 가져오기 전에 그 색이 4개 이상 남아 있을 때만 돼요.",
  },
  {
    id: "limit", group: "진행", watchOut: true, page: 2,
    question: "보석은 10개까지만 가질 수 있어요?",
    answer: "내 차례가 끝날 때만 10개로 맞추면 돼요.",
    detail: "차례 중에는 넘어도 괜찮아요. 끝날 때 넘은 만큼 원하는 것을 골라 돌려놓아요. 황금도 개수에 들어가요.",
  },
  {
    id: "one-noble", group: "진행", watchOut: true, page: 2,
    question: "귀족 두 명의 조건을 한꺼번에 채우면 둘 다 받아요?",
    answer: "아니요, 한 차례에 한 장만 받아요.",
    detail: "하나를 골라 받고, 남은 귀족은 다음 차례 끝에 그대로 있으면 받아요.",
  },
  {
    id: "end-round", group: "종료", watchOut: true, page: 2,
    question: "15점이 되면 바로 끝나요?",
    answer: "아니요, 모두 차례 수가 같아질 때까지 하고 끝나요.",
    detail: "선 플레이어의 오른쪽 사람이 마지막 차례예요. 그 사이에 더 높은 점수가 나오면 그 사람이 이겨요.",
  },

  // ── 진행 ──
  {
    id: "few-gems", group: "진행", page: 2,
    question: "남은 보석이 세 가지 색도 안 되면 어떻게 해요?",
    answer: "남은 색으로 2개나 1개만 가져와도 돼요.",
    detail: "서로 다른 색이어야 하는 건 그대로예요.",
  },
  {
    id: "gold", group: "진행", page: 2,
    question: "황금은 보석처럼 가져올 수 있어요?",
    answer: "아니요, 카드를 예약할 때만 받아요.",
    detail: "황금은 모든 색 대신 쓸 수 있고, 그 색 보석을 갖고 있어도 황금을 대신 내도 돼요.",
  },
  {
    id: "reserve-no-gold", group: "진행", page: 2,
    question: "황금이 다 떨어져도 예약할 수 있어요?",
    answer: "네, 황금 없이 카드만 가져와요.",
  },
  {
    id: "reserve-deck", group: "진행", page: 2,
    question: "더미에서 안 보이는 카드를 예약해도 돼요?",
    answer: "네, 세 더미 가운데 하나의 맨 위 카드를 혼자만 보고 가져와도 돼요.",
  },
  {
    id: "reserve-limit", group: "진행", page: 2,
    question: "예약한 카드를 버리고 새로 예약할 수 있어요?",
    answer: "아니요, 예약한 카드는 사야만 손에서 없어져요.",
    detail: "세 장을 갖고 있으면 더는 예약할 수 없어요. 게임이 끝날 때 손에 남아 있어도 벌점은 없어요.",
  },
  {
    id: "over-bonus", group: "진행", page: 2,
    question: "보너스가 카드 값보다 많으면 거슬러 받아요?",
    answer: "아니요, 보석을 안 내고 살 뿐 돌려받는 건 없어요.",
  },
  {
    id: "noble-when", group: "진행", page: 2,
    question: "귀족을 받는 것도 행동이에요?",
    answer: "아니요, 차례가 끝날 때 조건을 채웠는지 보고 받아요.",
    detail: "가진 개발 카드의 보너스만 세요. 손에 든 보석은 세지 않아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 2,
    question: "점수가 같으면 누가 이겨요?",
    answer: "개발 카드를 더 적게 산 사람이 이겨요.",
    detail: "그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "refill", group: "특수 상황", page: 2,
    question: "카드 더미가 떨어지면 어떻게 해요?",
    answer: "그 단계는 빈자리를 채우지 않고 남은 카드로 계속해요.",
  },
];
