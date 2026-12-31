import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "steal-chip", group: "진행", watchOut: true, page: 5,
    question: "다른 사람이 가져간 칩을 가져와도 돼요?",
    answer: "네, 언제든 가져올 수 있어요. 모두 앞에 하나씩 있으면 라운드가 끝나요.",
    detail: "이번 라운드 색 칩만 움직여요. 같은 색을 두 개 갖거나 남의 앞에 칩을 놓는 건 안 돼요.",
  },
  {
    id: "order", group: "진행", watchOut: true, page: 5,
    question: "동시에 같은 칩을 집으면 누가 먼저예요?",
    answer: "정해진 순서가 없어요. 가져간 칩을 다시 가져와도 되니 칩으로 의견을 맞춰요.",
  },
  {
    id: "talk", group: "진행", watchOut: true, page: 13,
    question: "내 패가 좋다고 말해도 돼요?",
    answer: "아니요, 내 패에 대한 건 아무것도 말하면 안 돼요.",
    detail: "펼쳐진 카드와 칩처럼 모두가 보는 것으로만 짐작해요.",
  },
  {
    id: "tie", group: "특수 상황", watchOut: true, page: 12,
    question: "두 사람의 조합이 완전히 같으면요?",
    answer: "두 사람끼리는 순서가 어떻게 돼도 맞은 걸로 봐요.",
    detail: "다른 사람들과의 순서는 맞아야 해요. 가운데 다섯 장이 모두에게 가장 좋은 조합일 때도 같은 조합이에요.",
  },

  // ── 진행 ──
  {
    id: "red-only", group: "진행", page: 8,
    question: "성공은 어떤 칩으로 정해요?",
    answer: "빨간색 칩만 봐요. 앞 라운드에서 순서가 틀린 건 괜찮아요.",
    detail: "별이 적은 사람부터 차례로 보여 줘요. 앞사람과 같거나 더 강하면 성공이에요(9쪽).",
  },
  {
    id: "seven", group: "진행", page: 9,
    question: "내 카드 두 장은 꼭 써야 해요?",
    answer: "아니요, 일곱 장 가운데 가장 강한 다섯 장을 골라요. 내 카드가 안 들어가도 돼요.",
  },
  {
    id: "ace", group: "진행", page: 11,
    question: "A는 스트레이트에서 1로도 써요?",
    answer: "네, A-2-3-4-5가 돼요. 가장 약한 스트레이트예요.",
    detail: "K-A-2-3-4처럼 A를 가운데에 두는 건 안 돼요.",
  },
  {
    id: "kicker", group: "진행", page: 10,
    question: "둘 다 같은 원페어면 어떻게 비교해요?",
    answer: "남은 카드 가운데 가장 높은 것부터 차례로 비교해요.",
    detail: "고른 다섯 장 안에서만 비교해요. 무늬에는 높낮이가 없어요.",
  },

  // ── 특수 상황 ──
  {
    id: "specialist", group: "특수 상황", page: 14,
    question: "해결사 카드는 언제 써요?",
    answer: "쇼다운 전이면 언제든, 모두 찬성했을 때 써요.",
    detail: "\"나눠 받은 후 즉시\"라고 적힌 것은 카드를 받자마자 해요. 안 썼어도 작전 하나가 끝나면 치워요.",
  },
  {
    id: "dark-chip", group: "특수 상황", page: 16,
    question: "도전 카드로 뒤집은 어두운 칩도 뺏어 올 수 있어요?",
    answer: "아니요, 누가 한 번 가져가면 주인이 안 바뀌어요.",
  },
  {
    id: "jack", group: "특수 상황", page: 19,
    question: "잭 해결사 카드로 플러시를 만들 수 있어요?",
    answer: "아니요, 무늬가 없는 J라서 플러시에는 못 써요.",
  },
  {
    id: "muscle", group: "특수 상황", page: 19,
    question: "어깨 카드를 가지면 늘 가장 강해요?",
    answer: "아니요, 같은 순위의 조합끼리만 가장 강해요.",
    example: "원페어끼리는 이기지만 트리플에게는 져요.",
  },
];
