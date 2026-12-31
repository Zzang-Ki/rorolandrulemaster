import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "giant-must", group: "진행", watchOut: true, page: 3,
    question: "거인이 싫은데 글자 도미노를 버려도 돼요?",
    answer: "아니요, 놓을 자리가 있으면 놓고 거인도 받아야 해요.",
    detail: "내 왕국의 왕관 하나를 직접 골라 거인으로 덮어요.",
  },
  {
    id: "no-crown", group: "특수 상황", watchOut: true, page: 3,
    question: "왕관이 하나도 없는데 거인이 오면요?",
    answer: "아무 일도 없어요. 거인은 그냥 무시해요.",
  },
  {
    id: "send", group: "진행", watchOut: true, page: 3,
    question: "발자국 도미노로 거인을 보낼 때 덮을 왕관은 누가 골라요?",
    answer: "거인을 받는 사람이 자기 왕국에서 골라요.",
    detail: "어느 상대에게 보낼지는 내가 정해요. 내 왕국에 거인이 없으면 효과가 없어요.",
  },

  // ── 세팅 ──
  {
    id: "five", group: "세팅", page: 2,
    question: "인원이 적어도 도미노를 5개씩 펼쳐요?",
    answer: "네, 언제나 5개를 줄 세우고 정해진 자리의 도미노를 버려요.",
    detail: "세 명이면 두 번째와 네 번째, 두 명이나 네 명이면 가운데를 고르기 전에 버려요(3쪽).",
  },

  // ── 진행 ──
  {
    id: "letters", group: "진행", page: 2,
    question: "글자 도미노는 줄 어디에 놓아요?",
    answer: "가장 작은 숫자보다 위에, 알파벳 순서로 놓아요.",
  },

  // ── 점수 ──
  {
    id: "covered", group: "점수", page: 3,
    question: "거인이 덮은 왕관은 점수에서 빠져요?",
    answer: "네, 끝날 때까지 덮여 있으면 없는 것으로 세요.",
  },
  {
    id: "quests", group: "점수", page: 4,
    question: "기본판의 중앙 왕국과 조화도 함께 써요?",
    answer: "아니요, 그 둘은 퀘스트 타일로 바뀌었어요. 뽑혔을 때만 써요.",
  },
  {
    id: "harmony", group: "점수", page: 4,
    question: "도미노를 버렸으면 퀘스트 점수를 못 받아요?",
    answer: "\"조화\"만 못 받아요. \"중앙 왕국\"은 왕국이 덜 찼어도 받아요.",
  },
];
