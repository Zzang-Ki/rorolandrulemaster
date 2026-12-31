import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "place", group: "진행", watchOut: true, page: 6,
    question: "길 카드는 빈자리 아무 데나 놓아도 돼요?",
    answer: "아니요, 출발 카드까지 끊기지 않고 이어지는 곳에만 놓아요.",
    detail: "맞닿은 모든 면의 길이 맞아야 하고, 카드를 가로로 눕힐 수 없어요.",
  },
  {
    id: "repair-two", group: "진행", watchOut: true, page: 7,
    question: "그림이 두 개인 수리 카드는 두 개를 고쳐요?",
    answer: "아니요, 둘 가운데 맞는 고장 카드 하나만 없애요.",
  },
  {
    id: "sabotaged", group: "진행", watchOut: true, page: 7,
    question: "고장 카드가 앞에 있으면 아무것도 못 해요?",
    answer: "길 카드만 못 놓아요. 행동 카드를 쓰거나 넘길 수 있어요.",
    detail: "같은 고장은 한 사람 앞에 하나만 놓을 수 있어요. 수리 카드를 미리 놓아 막아 둘 수는 없어요.",
  },
  {
    id: "no-saboteur", group: "특수 상황", watchOut: true, page: 9,
    question: "방해꾼이 한 명도 없는 라운드가 있어요?",
    answer: "네, 기본판을 서너 명이 하면 그럴 수 있어요.",
    detail: "그 라운드에 금을 못 찾으면 아무도 금을 못 받아요.",
  },

  // ── 진행 ──
  {
    id: "deck-out", group: "진행", page: 6,
    question: "뽑을 카드가 떨어지면 버린 카드를 섞어요?",
    answer: "아니요, 섞지 않고 남은 손으로만 계속해요.",
    detail: "모두 손에 카드가 없으면 라운드가 끝나요(8쪽).",
  },
  {
    id: "pass", group: "진행", page: 8,
    question: "낼 카드가 있는데 그냥 넘겨도 돼요?",
    answer: "네, 손에서 한 장을 뒷면으로 버리면 돼요.",
  },
  {
    id: "next-first", group: "진행", page: 9,
    question: "다음 라운드는 누가 먼저 해요?",
    answer: "마지막 카드를 낸 사람의 왼쪽 사람이에요.",
  },

  // ── 점수 ──
  {
    id: "gold-order", group: "점수", page: 8,
    question: "금 카드는 누가 먼저 골라요?",
    answer: "금에 닿은 광부부터 시계 반대 방향으로 한 장씩 골라요.",
    detail: "방해꾼이 금까지 이었다면 그 오른쪽의 첫 광부부터예요. 그래도 광부가 이긴 거예요(9쪽).",
  },
  {
    id: "saboteur-gold", group: "점수", page: 9,
    question: "방해꾼이 이기면 금을 얼마나 받아요?",
    answer: "한 명이면 4개, 두세 명이면 3개씩, 네 명이면 2개씩이에요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 9,
    question: "금이 같으면 누가 이겨요?",
    answer: "함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "goal-mismatch", group: "특수 상황", page: 8,
    question: "뒤집은 목적지 카드의 길이 옆 카드와 안 맞으면요?",
    answer: "목적지 카드만은 안 맞아도 괜찮아요.",
  },
  {
    id: "rockfall", group: "특수 상황", page: 7,
    question: "낙석으로 출발 카드나 목적지 카드를 없앨 수 있어요?",
    answer: "아니요, 길 카드만 없앨 수 있어요.",
    detail: "빈자리에는 맞는 카드를 다시 놓아도 돼요.",
  },
  {
    id: "ex-door", group: "특수 상황", page: 10,
    question: "확장판: 상대 팀이 금까지 이었는데 길에 우리 색 문이 있으면요?",
    answer: "우리 팀이 이겨요. 상대 팀은 우리 색 문을 못 지나가요.",
    detail: "대장, 기회주의자, 지질학자, 방해꾼이 이었고 길에 문이 없으면 두 팀이 함께 이겨요. 대장과 기회주의자, 지질학자는 어떤 문이든 지나가요(13쪽).",
  },
  {
    id: "ex-trapped", group: "특수 상황", page: 16,
    question: "확장판: 갇힌 채로 라운드가 끝나면요?",
    answer: "금을 못 받고 도둑질도 못 해요.",
    detail: "이긴 사람 수에서도 빼고 세요.",
  },
  {
    id: "ex-theft", group: "특수 상황", page: 16,
    question: "확장판: 도둑질 카드가 여러 장이면 누가 먼저 훔쳐요?",
    answer: "도둑질 카드를 가장 나중에 낸 사람부터 시계 방향이에요.",
    detail: "금을 다 나눈 다음에 해요.",
  },
  {
    id: "ex-bridge", group: "특수 상황", page: 13,
    question: "확장판: 다리 카드에서 옆길로 꺾어도 돼요?",
    answer: "아니요, 교차하는 두 길은 서로 이어지지 않아요.",
    detail: "두 길 가운데 하나만 출발 카드와 이어지면 놓을 수 있어요.",
  },
  {
    id: "ex-ladder", group: "특수 상황", page: 13,
    question: "확장판: 사다리는 출발 카드와 안 이어져도 놓을 수 있어요?",
    answer: "네, 길 카드 옆이면 돼요. 사다리끼리는 이어진 것으로 쳐요.",
    detail: "목적지 카드 바로 옆에는 못 놓아요.",
  },
  {
    id: "ex-empty", group: "특수 상황", page: 13,
    question: "확장판: 손에 카드가 없으면 어떻게 해요?",
    answer: "라운드가 끝날 때까지 차례를 건너뛰어요.",
  },
  {
    id: "two-goals", group: "특수 상황", page: 22,
    question: "새 목적지: 카드 한 장으로 목적지 두 곳에 닿으면요?",
    answer: "원하는 것부터 한 장씩 뒤집고, 효과를 마친 다음 다음 것을 뒤집어요.",
  },
];
