import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "open-bike", group: "진행", watchOut: true, page: 2,
    question: "펼쳐진 자전거 카드를 가져오면 한 장 더 받아요?",
    answer: "아니요, 그 한 장으로 끝이에요.",
    detail: "두 번째 카드로 펼쳐진 자전거를 가져올 수도 없어요. 더미에서 뽑은 카드가 자전거라면 상관없어요.",
  },
  {
    id: "double", group: "진행", watchOut: true, page: 1,
    question: "나란히 난 두 줄을 한 사람이 다 차지해도 돼요?",
    answer: "아니요, 한 사람은 한 줄만 차지할 수 있어요.",
    detail: "두 명이 할 때는 한 줄이 차지되면 나머지 줄은 아무도 못 써요.",
  },
  {
    id: "end-one", group: "종료", watchOut: true, page: 1,
    question: "누가 말을 다 쓰면 바로 끝나요?",
    answer: "아니요, 그 사람까지 모두 한 번씩 더 하고 끝나요.",
    detail: "전차와 지하철을 합쳐 1개 이하로 남으면 시작돼요.",
  },

  // ── 진행 ──
  {
    id: "subway-cards", group: "진행", page: 2,
    question: "지하철 노선은 말이 하나면 카드도 한 장이에요?",
    answer: "아니요, 카드는 노선 옆에 그려진 수만큼 내고 말만 하나 놓아요.",
    detail: "지하철은 지하철 노선에만, 전차는 전차 노선에만 놓아요.",
  },
  {
    id: "three-bikes", group: "진행", page: 2,
    question: "펼친 카드에 자전거가 세 장이면요?",
    answer: "언제든 다섯 장을 모두 버리고 새로 다섯 장을 펼쳐요.",
  },
  {
    id: "gray", group: "진행", page: 1,
    question: "회색 노선은 색을 섞어 내도 돼요?",
    answer: "아니요, 아무 색이나 고르되 한 가지 색으로 내요.",
    detail: "자전거는 어떤 색으로든 섞어 쓸 수 있어요.",
  },
  {
    id: "connected", group: "진행", page: 1,
    question: "노선은 내 노선에 이어서만 놓아요?",
    answer: "아니요, 떨어진 곳에 놓아도 돼요. 한 차례에 하나만 차지해요.",
  },
  {
    id: "tickets", group: "진행", page: 1,
    question: "목적지 카드를 더 뽑으면 버릴 수 있어요?",
    answer: "두 장 뽑아 한 장은 꼭 남겨야 해요. 남기기로 한 카드는 못 버려요.",
    detail: "더미에 한 장뿐이면 그 카드를 꼭 가져야 해요.",
  },
  {
    id: "hand", group: "진행", page: 2,
    question: "손에 든 카드는 몇 장까지예요?",
    answer: "제한이 없어요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 1,
    question: "점수가 같으면 누가 이겨요?",
    answer: "이룬 목적지 카드가 많은 사람이 이겨요.",
    detail: "그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "not-enough", group: "특수 상황", page: 1,
    question: "전차가 노선 칸보다 적게 남았으면요?",
    answer: "그 노선은 차지할 수 없어요.",
  },
];
