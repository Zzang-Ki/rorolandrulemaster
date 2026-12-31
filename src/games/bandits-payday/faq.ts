import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "own-set", group: "진행", watchOut: true, page: 13,
    question: "같은 팀끼리 카드를 합쳐서 세트를 만들어도 돼요?",
    answer: "아니요, 내 보관 영역에 있는 카드로만 만들어요.",
    detail: "그래서 분배 단계에 누가 어떤 카드를 가질지 잘 나눠야 해요. 번 동전은 팀이 함께 써요.",
  },
  {
    id: "wrap", group: "진행", watchOut: true, page: 15,
    question: "7 다음에 1을 이어서 연속된 숫자로 쳐도 돼요?",
    answer: "아니요, 7에서 끝나요.",
  },
  {
    id: "end-tie", group: "종료", watchOut: true, page: 14,
    question: "두 팀이 같은 라운드에 30코인을 넘기면 누가 이겨요?",
    answer: "동전이 더 많은 팀이 이겨요. 똑같으면 게임을 계속해요.",
  },

  // ── 진행 ──
  {
    id: "split", group: "진행", page: 11,
    question: "보물 다섯 장은 어떻게 나눠요?",
    answer: "2장과 3장, 또는 1장과 4장으로 나눠요.",
    detail: "다섯 장 가운데 한 장은 꼭 뒷면으로 놓아요.",
  },
  {
    id: "cash-order", group: "진행", page: 13,
    question: "환금 단계에는 어느 팀이 먼저 해요?",
    answer: "순서가 없어요. 모두 동시에 해요.",
    detail: "환금, 처분, 도움 요청을 원하는 순서로 원하는 만큼 하고, 안 해도 돼요.",
  },
  {
    id: "limit", group: "진행", page: 14,
    question: "보물은 몇 장까지 남겨 둬요?",
    answer: "혼자인 팀은 5장, 두 명인 팀은 리더 3장, 멤버 4장이에요.",
    detail: "승리를 확인한 다음에 세고, 넘으면 버려요.",
  },
  {
    id: "leader", group: "진행", page: 7,
    question: "간부 타일의 효과는 모두 쓸 수 있어요?",
    answer: "아니요, 리더 토큰이 놓인 사람의 효과만 써요.",
  },

  // ── 특수 상황 ──
  {
    id: "sneak", group: "특수 상황", page: 12,
    question: "슬쩍하기 카드는 언제 써요?",
    answer: "가져간 묶음에 있으면 바로 효과를 써요.",
    detail: "팀 안에서 카드를 나눠 갖기 전이에요.",
  },
  {
    id: "helper", group: "특수 상황", page: 13,
    question: "도우미 카드는 몇 번 쓸 수 있어요?",
    answer: "한 장에 한 번이에요. 환금 단계에만 써요.",
    detail: "카드에 따라 정해진 조건이 맞아야 쓸 수 있는 것도 있어요.",
  },
  {
    id: "deck-out", group: "특수 상황", page: 10,
    question: "보물 더미가 떨어지면요?",
    answer: "버린 카드를 섞어 새 더미를 만들고 모자란 만큼 마저 뽑아요.",
  },
];
