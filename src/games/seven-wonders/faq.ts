import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "buy-what", group: "진행", watchOut: true, page: 7,
    question: "이웃의 노란 카드에 있는 자원도 살 수 있어요?",
    answer: "아니요, 갈색과 회색 카드, 판에 적힌 시작 자원만 살 수 있어요.",
    detail: "이웃의 노란 카드와 불가사의 단계에서 나오는 자원은 못 사요.",
  },
  {
    id: "coin-now", group: "진행", watchOut: true, page: 7,
    question: "이번 차례에 받은 돈으로 바로 자원을 살 수 있어요?",
    answer: "아니요, 차례를 시작할 때 갖고 있던 돈만 써요.",
    detail: "이웃이 이번 차례에 지은 건물의 자원도 이번에는 못 사요.",
  },
  {
    id: "same-name", group: "진행", watchOut: true, page: 4,
    question: "같은 건물을 두 번 지어도 돼요?",
    answer: "아니요, 이름이 같은 카드는 내 도시에 한 장만 놓아요.",
  },
  {
    id: "last-card", group: "진행", watchOut: true, page: 5,
    question: "시대마다 마지막에 남은 한 장은 팔 수 있어요?",
    answer: "아니요, 동전 없이 그냥 버려요.",
    detail: "두 장을 받아 한 장만 쓰고 나머지는 버려요.",
  },

  // ── 진행 ──
  {
    id: "refuse", group: "진행", page: 7,
    question: "이웃에게 자원을 안 팔아도 돼요?",
    answer: "거절할 수 없어요. 자원 하나에 동전 2개를 받아요.",
    detail: "팔아도 자원은 내가 그대로 쓸 수 있고, 양쪽 이웃이 같은 자원을 함께 사도 돼요.",
  },
  {
    id: "used-up", group: "진행", page: 6,
    question: "자원은 쓰면 없어져요?",
    answer: "아니요, 차례마다 다시 쓸 수 있어요.",
    detail: "한 차례에는 기호 하나를 한 번만 써요.",
  },
  {
    id: "stage-order", group: "진행", page: 4,
    question: "불가사의는 아무 단계나 먼저 지어도 돼요?",
    answer: "아니요, 왼쪽부터 차례로 지어요. 시대는 상관없어요.",
    detail: "꼭 다 짓지 않아도 돼요. 단계 밑에 넣은 카드는 비용도 효과도 보지 않아요.",
  },
  {
    id: "chain", group: "진행", page: 7,
    question: "연결 기호가 없으면 그 카드는 못 지어요?",
    answer: "아니요, 적힌 자원을 내면 지을 수 있어요.",
    detail: "기호가 있으면 공짜로 지어요.",
  },
  {
    id: "pass", group: "진행", page: 5,
    question: "카드는 어느 쪽으로 넘겨요?",
    answer: "1시대와 3시대는 왼쪽, 2시대는 오른쪽이에요.",
  },

  // ── 점수 ──
  {
    id: "war-tie", group: "점수", page: 5,
    question: "군사력이 이웃과 같으면 어떻게 돼요?",
    answer: "둘 다 토큰을 받지 않아요.",
    detail: "진 쪽은 어느 시대든 −1점이고, 이긴 쪽만 시대마다 1, 3, 5점으로 커져요(2쪽).",
  },
  {
    id: "science", group: "점수", page: 8,
    question: "초록 카드는 같은 기호와 세트 가운데 하나만 계산해요?",
    answer: "둘 다 계산해서 더해요.",
    example: "세 기호가 하나씩이면 1 + 1 + 1에 세트 7점을 더해 10점이에요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 8,
    question: "점수가 같으면 누가 이겨요?",
    answer: "남은 돈이 많은 사람이 이겨요.",
    detail: "그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "choice-card", group: "특수 상황", page: 7,
    question: "두 자원 가운데 하나를 내는 이웃 카드는 누가 골라요?",
    answer: "사는 내가 골라요. 이웃이 무엇으로 썼는지는 상관없어요.",
  },
];
