import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "who-decides", group: "특수 상황", watchOut: true, page: 8,
    question: "오염이 어디로 번질지, 누구에게 피해를 줄지 누가 정해요?",
    answer: "능력 때문이면 그 능력을 쓴 정령이, 나머지는 다 같이 정해요.",
    detail: "끝내 의견이 갈리면 땅에 관한 일은 그 시작 보드의 정령이, 그 밖의 일은 게임 주인이 정해요.",
  },
  {
    id: "power-order", group: "진행", watchOut: true, page: 8,
    question: "여럿이 빠른 능력을 쓰면 누가 먼저예요?",
    answer: "정해진 순서가 없어요. 서로 의논해서 원하는 순서로 써요.",
    detail: "다만 능력 하나를 다 끝낸 뒤에 다음 능력을 써야 해요. 중간에 끼워 넣을 수 없어요.",
  },
  {
    id: "fast-later", group: "진행", watchOut: true, page: 8,
    question: "빠른 능력을 느린 능력 단계에 써도 돼요?",
    answer: "아니요, 빠른 능력 단계에 쓰지 않으면 포기하는 거예요.",
  },
  {
    id: "blight-once", group: "진행", watchOut: true, page: 9,
    question: "한 땅이 피해를 5 받으면 오염이 두 개 생겨요?",
    answer: "아니요, 2 이상이면 얼마를 받든 하나만 놓아요.",
    detail: "이미 오염이 있던 땅이면 이웃 땅 한 곳에 하나 더 번져요. 그 땅에도 오염이 있으면 또 번져요.",
  },
  {
    id: "presence-gone", group: "진행", watchOut: true, page: 15,
    question: "파괴된 현신은 정령 보드로 돌아와요?",
    answer: "아니요, 게임에서 빠져요. 한 정령의 현신이 섬에서 모두 사라지면 다 같이 져요(12쪽).",
  },

  // ── 진행 ──
  {
    id: "dahan-damage", group: "진행", page: 9,
    question: "다한이 받는 피해를 여럿에게 나눠도 돼요?",
    answer: "아니요, 피해 2마다 다한 하나를 파괴해야 해요. 1씩 나눠서 살릴 수 없어요.",
  },
  {
    id: "dahan-back", group: "진행", page: 9,
    question: "방어로 피해를 다 막아도 다한이 반격해요?",
    answer: "네, 살아 있는 다한은 모두 2씩 반격해요.",
    detail: "정복이 생략되거나 멈췄으면 반격도 없어요.",
  },
  {
    id: "build-what", group: "진행", page: 10,
    question: "건설할 때 마을인지 도시인지 어떻게 정해요?",
    answer: "그 땅에 마을이 도시보다 많으면 도시, 아니면 마을을 놓아요.",
    detail: "수가 같거나 탐험가만 있으면 마을이에요. 침략자가 없는 땅에는 짓지 않아요.",
  },
  {
    id: "explore-one", group: "진행", page: 10,
    question: "이웃에 도시가 여럿이면 탐험가도 여럿 와요?",
    answer: "아니요, 땅 하나에 언제나 한 명만 놓아요.",
    detail: "그 땅이나 이웃 땅에 마을이나 도시가 있거나 바다와 맞닿았을 때만 놓아요.",
  },
  {
    id: "fear-level", group: "진행", page: 9,
    question: "공포 카드는 얻었을 때의 위협 수준으로 써요?",
    answer: "아니요, 펼치는 지금의 위협 수준으로 써요.",
  },
  {
    id: "remove-fear", group: "진행", page: 18,
    question: "마을을 \"제거\"하거나 \"교체\"해도 공포가 생겨요?",
    answer: "아니요, \"파괴\"했을 때만 생겨요. 마을은 1, 도시는 2예요.",
    detail: "교체하면 받았던 피해도 새 침략자가 그대로 이어받아요.",
  },
  {
    id: "up-to", group: "진행", page: 17,
    question: "능력은 적힌 대로 다 해야 해요?",
    answer: "쓰기로 했으면 할 수 있는 만큼 다 해야 해요. \"까지\"라고 적힌 숫자만 골라서 줄일 수 있어요.",
    detail: "능력을 통째로 안 쓰는 건 괜찮아요. 낸 에너지는 못 돌려받지만 원소는 그대로 남아요.",
  },
  {
    id: "element-spend", group: "진행", page: 17,
    question: "원소는 쓰면 없어져요?",
    answer: "아니요, 있는지만 확인해요. 같은 원소로 여러 조건을 채울 수 있어요.",
    detail: "원소는 차례가 끝나면 사라져요. 에너지는 남지만 다른 정령에게 줄 수 없어요(13쪽).",
  },
  {
    id: "forget", group: "진행", page: 18,
    question: "주요 능력을 얻을 때 어떤 카드를 잊을 수 있어요?",
    answer: "손, 버린 더미, 이번에 낸 카드까지 아무 카드나 돼요. 방금 얻은 카드도 돼요.",
    detail: "이번에 낸 카드를 잊으면 그 원소도 바로 사라져요.",
  },

  // ── 종료 ──
  {
    id: "deck-out", group: "종료", page: 12,
    question: "침략자 덱이 비면 바로 져요?",
    answer: "아니요, 탐사할 때 뽑을 카드가 없으면 져요.",
    detail: "마지막 카드가 나온 뒤에도 다음 탐사 전까지는 이길 기회가 있어요.",
  },
  {
    id: "both", group: "종료", page: 12,
    question: "이기는 조건과 지는 조건이 동시에 되면요?",
    answer: "이긴 거예요. 새 위협 수준이 열리면 새 승리 조건도 그 자리에서 바로 적용돼요.",
  },

  // ── 특수 상황 ──
  {
    id: "fear-more", group: "특수 상황", page: 9,
    question: "공포 카드를 쓰다가 공포 카드를 또 얻으면요?",
    answer: "맨 뒤에 놓고 이번에 마지막으로 써요.",
  },
  {
    id: "repeat", group: "특수 상황", page: 19,
    question: "능력을 반복하면 원소도 한 번 더 얻어요?",
    answer: "아니요, 원소는 카드를 낼 때 한 번만 얻어요. 반복할 때 대상은 다르게 골라도 돼요.",
  },
];
