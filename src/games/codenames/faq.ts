import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "plus-one", group: "진행", watchOut: true, page: 4,
    question: "팀장이 말한 숫자보다 더 많이 골라도 돼요?",
    answer: "네, 한 번 더 고를 수 있어요. 2라고 했으면 세 번까지예요.",
    detail: "앞 차례의 힌트로 찾아도 돼요. 틀리면 바로 차례가 끝나요.",
  },
  {
    id: "at-least", group: "진행", watchOut: true, page: 4,
    question: "자신이 없으면 하나도 안 고르고 넘겨도 돼요?",
    answer: "아니요, 한 번은 꼭 골라야 해요. 그다음에는 언제든 멈춰도 돼요.",
  },
  {
    id: "on-table", group: "진행", watchOut: true, page: 6,
    question: "테이블에 있는 단어를 힌트로 써도 돼요?",
    answer: "아니요, 덮이기 전에는 그 단어도, 그 단어의 일부도 안 돼요.",
    example: "눈사람이 있으면 눈, 사람, 첫눈도 안 돼요. 요원 카드로 덮인 다음에는 써도 돼요.",
  },
  {
    id: "last-other", group: "종료", watchOut: true, page: 5,
    question: "상대 팀의 마지막 단어를 우리가 고르면요?",
    answer: "상대 팀이 이겨요.",
  },

  // ── 진행 ──
  {
    id: "unsure", group: "진행", page: 6,
    question: "이 힌트를 써도 되는지 모르겠으면요?",
    answer: "상대 팀장에게만 몰래 물어보고, 괜찮다고 하면 써요.",
  },
  {
    id: "foreign", group: "진행", page: 6,
    question: "영어로 힌트를 줘도 돼요?",
    answer: "아니요, 우리말로 줘요. 우리말처럼 쓰는 외래어는 괜찮아요.",
    example: "사과의 힌트로 애플은 안 되지만 잼이나 파이는 돼요.",
  },
  {
    id: "letters", group: "진행", page: 6,
    question: "글자 수나 첫소리를 힌트로 줘도 돼요?",
    answer: "아니요, 뜻으로만 힌트를 줘요. 놓인 자리도 안 돼요.",
    detail: "숫자나 글자가 뜻과 이어지면 괜찮아요. 문어에 \"여덟\"은 돼요.",
  },
  {
    id: "homonym", group: "진행", page: 6,
    question: "소리나 글자가 같은 다른 단어로 힌트를 줘도 돼요?",
    answer: "글자가 같으면 되고, 소리만 같으면 안 돼요.",
    detail: "하기 전에 다 함께 정하면 소리가 같은 단어도 허락할 수 있어요(7쪽).",
    example: "\"밤\"은 달과 땅콩에 함께 쓸 수 있어요. 빛에는 \"빚\"과 관련된 힌트를 못 줘요.",
  },
  {
    id: "timer", group: "진행", page: 5,
    question: "모래시계는 꼭 써야 해요?",
    answer: "아니요, 누가 너무 오래 생각할 때 뒤집어서 재촉하는 데 써요.",
  },

  // ── 특수 상황 ──
  {
    id: "wrong-hint", group: "특수 상황", page: 5,
    question: "규칙에 어긋난 힌트를 주면 어떻게 돼요?",
    answer: "그 팀의 차례가 바로 끝나고, 상대 팀장은 자기 팀 단어 하나를 덮어요.",
    detail: "아무도 눈치채지 못하고 지나갔으면 올바른 힌트로 쳐요.",
  },
  {
    id: "zero", group: "특수 상황", page: 7,
    question: "숫자를 0이나 무제한으로 불러도 돼요?",
    answer: "숙련자 규칙이에요. 둘 다 몇 번이든 고를 수 있어요.",
    detail: "0은 그 힌트와 이어진 우리 단어가 하나도 없다는 뜻이에요. 0이어도 한 번은 골라야 해요.",
  },
  {
    id: "two", group: "특수 상황", page: 8,
    question: "두 명이면 상대 팀은 어떻게 해요?",
    answer: "상대 차례마다 팀장이 상대 팀 단어 하나를 골라 덮어요.",
    detail: "상대 단어가 다 덮이거나 암살자를 고르면 져요. 이기면 남은 상대 단어 수가 점수예요.",
  },
];
