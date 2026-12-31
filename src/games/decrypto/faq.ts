import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "order", group: "진행", watchOut: true, page: 6,
    question: "두 팀이 다 적었으면 누가 먼저 답을 말해요?",
    answer: "상대 팀이 먼저 말하고, 힌트를 준 팀이 나중에 말해요.",
    detail: "라운드마다 흰색 팀 힌트를 먼저 하고, 코드를 공개한 다음 검은색 팀이 똑같이 해요.",
  },
  {
    id: "round-one", group: "진행", watchOut: true, page: 6,
    question: "첫 라운드에도 상대 코드를 맞혀요?",
    answer: "아니요, 1라운드에는 건너뛰어요. 모인 힌트가 없어서예요.",
  },
  {
    id: "no-reward", group: "점수", watchOut: true, page: 6,
    question: "우리 팀 코드를 맞히면 뭘 받아요?",
    answer: "아무것도 안 받아요. 못 맞히면 오답 토큰을 받아요.",
    detail: "상대 코드를 맞히면 해독 토큰을 받고, 못 맞혀도 벌은 없어요.",
  },
  {
    id: "both-two", group: "종료", watchOut: true, page: 7,
    question: "해독 토큰 2개와 오답 토큰 2개가 한꺼번에 모이면요?",
    answer: "해독은 1점, 오답은 −1점으로 세서 점수가 높은 팀이 이겨요.",
    detail: "두 팀이 함께 2개를 모았거나 8라운드까지 안 끝났을 때도 같아요. 점수가 같으면 상대 단어 네 개를 추리해 더 많이 맞힌 팀이 이기고, 그래도 같으면 함께 이겨요.",
  },

  // ── 진행 ──
  {
    id: "reuse", group: "진행", page: 8,
    question: "전에 쓴 힌트를 또 써도 돼요?",
    answer: "아니요, 우리 팀 것도 상대 팀 것도 다시 못 써요.",
    detail: "가림막에 있는 단어도 힌트로 못 써요.",
  },
  {
    id: "private", group: "진행", page: 8,
    question: "우리끼리만 아는 일로 힌트를 줘도 돼요?",
    answer: "아니요, 혼자만 아는 사적인 힌트는 안 돼요.",
    detail: "글자나 소리, 놓인 자리로 힌트를 주는 것도 안 되고 뜻으로만 줘요.",
  },
  {
    id: "form", group: "진행", page: 8,
    question: "힌트는 한 단어로만 줘야 해요?",
    answer: "아니요, 문장, 노래, 춤도 돼요. 코드 한 자리마다 하나씩 줘요.",
    detail: "적은 그대로 말하고, 말한 다음에 고치거나 설명을 덧붙일 수 없어요. 어떻게 쓰는 말인지 물으면 정확히 알려 줘요.",
  },
  {
    id: "timer", group: "진행", page: 6,
    question: "모래시계는 언제 뒤집어요?",
    answer: "먼저 다 적은 코드 마스터가 뒤집어요. 상대는 30초 안에 끝내야 해요.",
    detail: "처음 할 때는 빼고 해도 돼요.",
  },
  {
    id: "same-card", group: "진행", page: 7,
    question: "한번 나온 코드가 또 나올 수 있어요?",
    answer: "네, 쓴 코드 카드를 더미에 다시 넣고 섞어요.",
  },

  // ── 종료 ──
  {
    id: "end-when", group: "종료", page: 7,
    question: "토큰 두 개가 모이면 바로 끝나요?",
    answer: "아니요, 그 라운드에서 두 팀이 모두 마친 다음에 확인해요.",
  },

  // ── 특수 상황 ──
  {
    id: "three", group: "특수 상황", page: 12,
    question: "세 명이면 어떻게 이겨요?",
    answer: "혼자 하는 사람이 5라운드 안에 해독 토큰 2개를 모으면 이기고, 아니면 두 명 팀이 이겨요.",
    detail: "두 명 팀이 자기 코드를 틀려도 혼자 하는 사람이 해독 토큰을 받아요.",
  },
];
