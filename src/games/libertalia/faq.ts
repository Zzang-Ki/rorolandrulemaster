import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "same-card", group: "진행", watchOut: true, page: 4,
    question: "같은 인물을 여럿이 내면 어떤 순서로 놓아요?",
    answer: "명성이 높은 사람의 카드를 더 오른쪽에 놓아요.",
    detail: "낮에는 왼쪽 사람이 먼저, 저녁에는 오른쪽 사람이 먼저 해요.",
  },
  {
    id: "order", group: "진행", watchOut: true, page: 4,
    question: "낮과 저녁은 순서가 달라요?",
    answer: "네, 낮은 왼쪽부터, 저녁은 오른쪽부터 해요. 밤은 모두 함께 해요.",
  },
  {
    id: "must", group: "진행", watchOut: true, page: 4,
    question: "능력을 쓰기 싫으면 안 써도 돼요?",
    answer: "아니요, \"원한다면\"이라고 적힌 것만 고를 수 있고 나머지는 꼭 해야 해요.",
  },
  {
    id: "anchor", group: "점수", watchOut: true, page: 5,
    question: "항해 끝에 능력 순서를 바꿔서 더블룬을 덜 잃어도 돼요?",
    answer: "안 돼요. 순서는 마음대로지만, 잃는 걸 피하려고 0개일 때 먼저 하면 안 돼요.",
  },

  // ── 진행 ──
  {
    id: "fame-over", group: "진행", page: 6,
    question: "명성 트랙 끝에 있는데 명성을 또 얻으면요?",
    answer: "넘치는 명성 하나마다 1 더블룬을 받아요.",
    detail: "반대로 가장 왼쪽에서 더 잃으면 하나마다 1 더블룬을 잃어요.",
  },
  {
    id: "fame-move", group: "진행", page: 6,
    question: "명성을 얻으면 다른 사람 토큰은 어떻게 돼요?",
    answer: "한 칸씩 왼쪽으로 밀려요. 한 칸에는 늘 토큰이 하나예요.",
    detail: "안 쓰는 색의 토큰도 트랙에 있어서 여섯 칸이 모두 차 있어요.",
  },
  {
    id: "leftover-loot", group: "진행", page: 4,
    question: "저녁이 끝났는데 전리품이 남으면요?",
    answer: "주머니에 다시 넣어요. 다음 날로 넘어가지 않아요.",
  },
  {
    id: "hand-keep", group: "진행", page: 5,
    question: "항해가 끝나면 손에 남은 카드는요?",
    answer: "그대로 들고 가요. 다음 항해에 새로 받는 6장을 더해 써요.",
    detail: "버리는 것은 함선에 있는 인물과 전리품, 더블룬이에요. 남기라고 적힌 것은 남겨요.",
  },
  {
    id: "open-info", group: "진행", page: 7,
    question: "전리품이나 점수를 숨겨도 돼요?",
    answer: "아니요, 전리품과 점수는 모두에게 보여야 해요.",
    detail: "더블룬도 누구나 볼 수 있어요(3쪽). 내 무덤에 있는 카드는 언제든 다시 봐도 돼요(4쪽).",
  },

  // ── 점수 ──
  {
    id: "below-zero", group: "점수", page: 4,
    question: "더블룬이 없는데 잃으라고 하면요?",
    answer: "0개로 두면 돼요. 빚은 생기지 않아요.",
    detail: "점수 다이얼은 항해가 끝날 때만 움직이니 이미 얻은 점수에서 빼지 않아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 7,
    question: "마지막에 점수가 같으면 누가 이겨요?",
    answer: "명성이 더 높은 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "loot-once", group: "특수 상황", page: 6,
    question: "전리품의 저녁 능력은 매일 써요?",
    answer: "아니요, 처음 가져올 때 한 번만 써요.",
    detail: "다른 사람에게 넘겨줄 때도 다시 쓰지 않아요.",
  },
  {
    id: "cadet", group: "특수 상황", page: 4,
    question: "두 명일 때 사관 후보생은 어떻게 써요?",
    answer: "20.5번 인물처럼 자리만 차지해요. 저녁에 그 바로 왼쪽 인물의 상대가 전리품 하나를 없애요.",
    detail: "그 인물이 전리품을 가져가기 전에 없애고, 그 전리품은 효과 없이 주머니로 가요. 사관 후보생은 버려지지 않아요.",
  },
];
