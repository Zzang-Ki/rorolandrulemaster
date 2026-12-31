import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "senior", group: "진행", watchOut: true, page: 7,
    question: "원로 일꾼은 꽉 찬 행동에도 갈 수 있어요?",
    answer: "네, 갈 수 있어요. 칸 대신 그림 위에 놓아요.",
    detail: "여러 명이 저마다 원로 일꾼을 놓아도 돼요. 보너스 칸에 놓지 않았으면 보너스는 못 받아요.",
  },
  {
    id: "season", group: "진행", watchOut: true, page: 7,
    question: "여름에 쓴 일꾼을 겨울에 또 써도 돼요?",
    answer: "아니요, 한 해에 한 번만 써요. 겨울 몫을 남겨 두세요.",
    detail: "여름에 넘기면 여름에는 더 못 놓지만 겨울에는 다시 할 수 있어요.",
  },
  {
    id: "bonus-only", group: "진행", watchOut: true, page: 7,
    question: "보너스만 받고 행동은 안 해도 돼요?",
    answer: "아니요, 행동은 꼭 해야 해요. 보너스는 안 받아도 돼요.",
    detail: "행동과 보너스의 순서는 마음대로예요.",
  },
  {
    id: "end", group: "종료", watchOut: true, page: 6,
    question: "누가 20점이 되면 바로 끝나요?",
    answer: "아니요, 그 해의 연말까지 하고 끝나요. 20점을 넘겨도 돼요.",
  },
  {
    id: "visitor-all", group: "특수 상황", watchOut: true, page: 10,
    question: "방문객 카드의 효과를 일부만 할 수 있어도 써요?",
    answer: "아니요, 적힌 것을 모두 할 수 있을 때만 써요.",
    detail: "\"또는\"이 있으면 하나만 고르면 돼요. 여러 효과의 순서는 마음대로예요.",
  },

  // ── 진행 ──
  {
    id: "turn-order", group: "진행", page: 6,
    question: "계절마다 누가 먼저 해요?",
    answer: "기상 차트에서 가장 위에 있는 사람부터예요. 한 해 동안 안 바뀌어요.",
    detail: "다른 일로 순서를 정해야 할 때도 이 순서를 따라요(20쪽).",
  },
  {
    id: "mix", group: "진행", page: 15,
    question: "적포도 두 개를 합쳐 레드 와인 하나를 만들어도 돼요?",
    answer: "아니요, 한 개로 하나만 만들어요. 섞는 건 블러쉬와 스파클링뿐이에요.",
    detail: "블러쉬는 적포도와 백포도 하나씩, 스파클링은 적포도 둘과 백포도 하나예요.",
  },
  {
    id: "order-value", group: "진행", page: 16,
    question: "주문보다 좋은 와인을 내도 돼요?",
    answer: "네, 적힌 값보다 크거나 같으면 돼요.",
  },
  {
    id: "harvest-twice", group: "진행", page: 14,
    question: "같은 밭을 한 해에 두 번 수확해도 돼요?",
    answer: "아니요, 밭마다 한 해에 한 번이에요. 요크로 수확해도 한 번으로 쳐요.",
    detail: "수확해도 포도나무는 밭에 그대로 남아요.",
  },
  {
    id: "hand-limit", group: "진행", page: 17,
    question: "손에 드는 카드는 몇 장까지예요?",
    answer: "연말에만 7장으로 줄여요. 그 전에는 더 들고 있어도 돼요.",
  },

  // ── 점수 ──
  {
    id: "residual", group: "점수", page: 16,
    question: "잔금은 받으면 다시 0이 돼요?",
    answer: "아니요, 그대로 있어서 해마다 받아요. 5까지만 올라가요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 17,
    question: "동점이면 누가 이겨요?",
    answer: "리라가 많은 사람이 이겨요.",
    detail: "그것도 같으면 저장고에 있는 와인의 가치를 더해 비교하고, 다음은 포도의 가치예요.",
  },

  // ── 특수 상황 ──
  {
    id: "new-worker", group: "특수 상황", page: 10,
    question: "새로 훈련한 일꾼은 바로 써요?",
    answer: "아니요, 다음 해부터 써요. 방문객 카드로 얻은 일꾼도 마찬가지예요.",
    detail: "카드에 바로 쓸 수 있다고 적혀 있으면 써도 돼요.",
  },
  {
    id: "harvest-full", group: "특수 상황", page: 14,
    question: "수확한 포도를 놓을 칸이 이미 찼으면요?",
    answer: "한 단계 낮은 빈칸에 놓아요. 놓을 곳이 없으면 버려요.",
    detail: "와인도 똑같이 해요(15쪽).",
  },
  {
    id: "no-cellar", group: "특수 상황", page: 15,
    question: "저장고가 작은데 높은 와인을 만들면요?",
    answer: "지금 저장고에 들어가는 가장 높은 칸으로 낮춰 놓아요.",
    example: "중형 저장고가 없으면 4짜리 적포도는 3짜리 레드 와인이 돼요.",
  },
  {
    id: "age-stop", group: "특수 상황", page: 17,
    question: "더 숙성할 자리가 없는 와인은 버려요?",
    answer: "아니요, 지금 칸에 그대로 남아요.",
    detail: "4 이상은 중형 저장고, 7 이상은 대형 저장고가 있어야 올라가요. 9가 가장 높아요.",
  },
  {
    id: "organizer", group: "특수 상황", page: 11,
    question: "설계자 카드로 겨울 칸에 놓은 일꾼은 언제 움직여요?",
    answer: "겨울이 시작되자마자 가장 먼저 해요. 그다음 원래 순서대로 해요.",
  },
];
