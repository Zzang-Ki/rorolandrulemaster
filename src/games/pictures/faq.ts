import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "all-pieces", group: "진행", watchOut: true, page: 1,
    question: "재료를 모두 써야 해요?",
    answer: "아니요, 일부만 써도 돼요. 예외가 두 가지 있어요.",
    detail: "그림 카드는 2장에서 5장을 나란히 놓고, 색깔 큐브는 꼭 9개를 액자에 3×3으로 넣어요.",
  },
  {
    id: "before-open", group: "진행", watchOut: true, page: 1,
    question: "토큰을 먼저 공개하고 답을 말해요?",
    answer: "아니요, 다른 사람들이 답을 말한 다음에 공개해요.",
    detail: "시계 방향으로 한 명씩 확인해요.",
  },
  {
    id: "owner-score", group: "점수", watchOut: true, page: 1,
    question: "맞힌 사람만 점수를 받아요?",
    answer: "아니요, 사진을 만든 사람도 맞힌 사람 한 명에 1점씩 받아요.",
    example: "남의 사진 2개를 맞히고 내 사진을 3명이 맞혔으면 5점이에요.",
  },

  // ── 진행 ──
  {
    id: "blind", group: "진행", page: 1,
    question: "모르겠으면 비워 둬도 돼요?",
    answer: "너무 오래 걸리면 아무 좌표나 찍어서 적어요.",
  },
  {
    id: "photo-stay", group: "진행", page: 1,
    question: "라운드마다 사진을 바꿔요?",
    answer: "아니요, 사진 16장은 게임이 끝날 때까지 그대로예요.",
    detail: "같은 사진을 같은 재료로 또 만드는 게 싫으면, 토큰을 새로 뽑거나 쓴 사진을 바꾸는 변형 규칙을 정하고 해요.",
  },
  {
    id: "rotate", group: "진행", page: 1,
    question: "서너 명이면 남는 재료는 어떻게 돌려요?",
    answer: "남는 재료도 가장 나이 많은 사람의 오른쪽에 두고 함께 한 자리씩 왼쪽으로 돌려요.",
    detail: "그래서 가장 나이 많은 사람은 앞 라운드에 안 쓴 재료를 받아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 1,
    question: "점수가 같으면 누가 이겨요?",
    answer: "동점인 사람이 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "same-photo", group: "특수 상황", page: 1,
    question: "두 사람이 같은 사진을 뽑을 수도 있어요?",
    answer: "네, 좌표 토큰이 자리마다 세 개씩 있어서 그럴 수 있어요.",
  },
];
