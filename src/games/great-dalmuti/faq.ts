import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "jester", group: "진행", watchOut: true, page: 4,
    question: "조커는 몇으로 쳐요?",
    answer: "혼자 내면 13으로 가장 나쁘고, 다른 카드와 함께 내면 그 카드와 같은 숫자가 돼요.",
  },
  {
    id: "same-count", group: "진행", watchOut: true, page: 7,
    question: "앞사람보다 더 많은 장수를 내도 돼요?",
    answer: "아니요, 장수는 똑같이 내고 숫자는 더 작아야 해요.",
  },
  {
    id: "pass-again", group: "진행", watchOut: true, page: 7,
    question: "한 번 넘기면 이번에는 더 못 내요?",
    answer: "아니요, 차례가 다시 돌아오면 또 낼 수 있어요.",
    detail: "모두 잇따라 넘기면 마지막에 낸 사람이 새로 시작해요.",
  },
  {
    id: "tax-jester", group: "진행", watchOut: true, page: 6,
    question: "세금으로 조커를 내야 해요?",
    answer: "아니요, 세금에서 조커는 가장 나쁜 카드로 쳐요.",
    detail: "농노는 가장 좋은 카드를 골라 주고, 달무티는 아무 카드나 골라 줘요. 모두 동시에 바꿔요.",
  },

  // ── 세팅 ──
  {
    id: "uneven", group: "세팅", page: 5,
    question: "카드 수가 사람마다 달라도 돼요?",
    answer: "네, 80장을 끝까지 나눠서 몇 명은 한 장 더 받아요.",
  },
  {
    id: "seat-tie", group: "세팅", page: 5,
    question: "처음 뽑은 카드가 같으면요?",
    answer: "같은 사람끼리 한 장씩 더 뽑아 정해요.",
  },

  // ── 특수 상황 ──
  {
    id: "revolution", group: "특수 상황", page: 6,
    question: "조커 두 장을 받으면 꼭 혁명을 해야 해요?",
    answer: "아니요, 하고 싶을 때만 해요. 하면 이번 판은 세금이 없어요.",
    detail: "대농노가 하면 큰 혁명이라 모두 반대 신분과 자리를 바꿔요.",
  },
  {
    id: "out-lead", group: "특수 상황", page: 8,
    question: "마지막 카드를 내고 나간 사람을 아무도 못 이기면 누가 시작해요?",
    answer: "시계 방향으로 카드가 남은 다음 사람이 시작해요.",
  },
  {
    id: "show-card", group: "특수 상황", page: 12,
    question: "나눠 주다가 카드가 뒤집히면요?",
    answer: "선택 규칙으로, 원래 받을 사람이 받을지 대농노가 받을지 대달무티가 정해요.",
    detail: "대농노가 받으면 자기 손에서 무작위로 한 장을 뽑아 대신 줘요.",
  },
  {
    id: "newcomer", group: "특수 상황", page: 9,
    question: "중간에 새로 온 사람은 어디에 앉아요?",
    answer: "다음 판부터 가운데 신분인 상인으로 들어와요.",
  },
  {
    id: "few", group: "특수 상황", page: 10,
    question: "네다섯 명이라 카드가 너무 많으면요?",
    answer: "다섯 명이면 12를, 네 명이면 11과 12를 빼도 돼요.",
  },
];
