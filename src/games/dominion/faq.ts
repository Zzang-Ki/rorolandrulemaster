import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "order", group: "특수 상황", watchOut: true, page: 9,
    question: "카드 효과가 여러 명에게 미치면 누가 먼저 해요?",
    answer: "차례인 사람부터 시계 방향으로 해요.",
    detail: "마녀처럼 남에게만 미치는 카드는 왼쪽 사람부터예요. 저주가 모자라면 앞사람부터 받고 끝나요(13쪽).",
  },
  {
    id: "moat", group: "특수 상황", watchOut: true, page: 14,
    question: "해자를 보여 주면 카드가 없어져요?",
    answer: "아니요, 손에 그대로 있어요. 공격받을 때마다 다시 보여 줘도 돼요.",
    detail: "막는 건 나에게 오는 효과뿐이에요. 마녀를 쓴 사람은 카드 2장을 그대로 뽑아요.",
  },
  {
    id: "end", group: "종료", watchOut: true, page: 6,
    question: "속주가 떨어지면 바로 끝나요?",
    answer: "아니요, 그 차례까지 마치고 끝나요. 아무 카드나 세 더미가 떨어져도 똑같아요.",
    detail: "동이나 저주 더미도 함께 세요. 다섯 명이 넘으면 네 더미예요(9쪽).",
  },
  {
    id: "buy-money", group: "진행", watchOut: true, page: 5,
    question: "카드를 산 다음에 재물 카드를 더 내도 돼요?",
    answer: "아니요, 재물을 먼저 다 내고 나서 사요.",
    detail: "두 번 살 수 있을 때도 마찬가지예요.",
  },
  {
    id: "shuffle", group: "진행", watchOut: true, page: 8,
    question: "덱이 비면 바로 버린 카드를 섞어요?",
    answer: "아니요, 카드가 더 필요할 때만 섞어요.",
    detail: "필요한 만큼 안 남았으면 버린 카드를 섞어 덱 밑에 넣고 이어서 뽑아요. 그래도 모자라면 있는 만큼만 뽑아요.",
  },

  // ── 진행 ──
  {
    id: "partial", group: "진행", page: 4,
    question: "지시를 다 못 따르는 액션 카드도 쓸 수 있어요?",
    answer: "네, 쓸 수 있어요. 대신 따를 수 있는 건 모두 따라야 해요.",
  },
  {
    id: "count", group: "진행", page: 9,
    question: "남은 덱이나 버린 카드를 세어 봐도 돼요?",
    answer: "내 덱의 장수만 세어도 돼요. 버린 카드와 남의 덱은 안 돼요.",
    detail: "손에 든 장수와 버린 더미 맨 위 카드, 폐기장은 누구나 볼 수 있어요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 6,
    question: "점수가 같으면 누가 이겨요?",
    answer: "차례를 더 적게 한 사람이 이겨요. 그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "same-time", group: "특수 상황", page: 9,
    question: "나에게 두 가지 일이 동시에 생기면요?",
    answer: "내가 원하는 순서대로 해요.",
  },
  {
    id: "throne", group: "특수 상황", page: 13,
    question: "알현실로 알현실을 쓰면 한 카드를 네 번 써요?",
    answer: "아니요, 액션 카드 두 장을 두 번씩 써요.",
    detail: "첫 번째 카드를 두 번 끝낸 다음 두 번째 카드를 두 번 해요. 알현실로 쓴 카드는 액션 횟수를 줄이지 않아요.",
  },
  {
    id: "self-trash", group: "특수 상황", page: 12,
    question: "개조나 예배당으로 그 카드 자신을 폐기할 수 있어요?",
    answer: "아니요, 쓴 카드는 이미 손에 없어요. 손에 같은 카드가 또 있으면 그건 돼요.",
  },
  {
    id: "remodel-coin", group: "특수 상황", page: 12,
    question: "개조로 얻을 때 돈을 보태도 돼요?",
    answer: "아니요, 카드에 적힌 비용까지만 돼요.",
    detail: "작업장과 장인도 마찬가지예요(14쪽). 폐기한 카드보다 싼 카드나 똑같은 카드를 얻어도 돼요.",
  },
  {
    id: "militia", group: "특수 상황", page: 13,
    question: "손에 세 장 이하인데 민병대를 맞으면요?",
    answer: "버리지 않아요.",
    detail: "네 장 이상이면 세 장이 남을 때까지 버려요.",
  },
  {
    id: "merchant", group: "특수 상황", page: 13,
    question: "상인을 쓰고 은을 두 장 내면 돈을 두 번 더 받아요?",
    answer: "아니요, 처음 낸 은 한 장에만 더 받아요.",
    detail: "상인을 두 장 썼으면 그 첫 번째 은에 상인마다 1씩 더해요.",
  },
  {
    id: "vassal", group: "특수 상황", page: 13,
    question: "신하로 나온 액션 카드는 액션 횟수를 써요?",
    answer: "아니요, 횟수는 그대로예요. 쓰기 싫으면 안 써도 돼요.",
  },
];
