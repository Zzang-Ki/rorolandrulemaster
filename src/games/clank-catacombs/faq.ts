import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "must-play", group: "진행", watchOut: true, page: 6,
    question: "손에 든 카드는 다 써야 해요?",
    answer: "네, 차례를 마치기 전에 모두 써야 해요. 순서는 마음대로예요.",
    detail: "남은 기술, 전투력, 이동력은 차례가 끝나면 사라져요.",
  },
  {
    id: "refill", group: "진행", watchOut: true, page: 7,
    question: "던전 구역에서 카드를 가져가면 바로 채워요?",
    answer: "아니요, 차례를 마칠 때 여섯 장이 되게 채워요.",
  },
  {
    id: "attack-once", group: "진행", watchOut: true, page: 12,
    question: "드래곤 그림이 두 장 나오면 두 번 공격해요?",
    answer: "아니요, 한 번만 공격해요. 새로 나온 카드의 그림만 봐요.",
  },
  {
    id: "crystal", group: "진행", watchOut: true, page: 10,
    question: "수정 동굴에 들어가면 이번 차례에 못 움직여요?",
    answer: "네, 이동력은 더 못 써요. 순간 이동은 할 수 있어요.",
  },
  {
    id: "one-artifact", group: "진행", watchOut: true, page: 8,
    question: "유물은 하나만 들 수 있어요?",
    answer: "네, 가지면 다른 것으로 바꿀 수도 없어요. 배낭을 사면 하나 더 들어요.",
    detail: "방에 들어가자마자 가져올 필요는 없어요. 가져올 때마다 드래곤이 한 칸 나아가요.",
  },

  // ── 진행 ──
  {
    id: "room-reward", group: "진행", page: 10,
    question: "같은 방에 두 번 들어가면 보상을 또 받아요?",
    answer: "한 차례에 한 번만 받아요. 다음 차례에 다시 들어가면 또 받아요.",
  },
  {
    id: "lock-open", group: "진행", page: 7,
    question: "연 자물쇠는 다음 사람도 지나가요?",
    answer: "네, 한 번 열린 길은 모두 지나가요.",
    detail: "상자, 서고, 감옥은 한 번 열면 끝이라 다시 못 열어요(8쪽).",
  },

  // ── 종료 ──
  {
    id: "knocked", group: "종료", page: 14,
    question: "쓰러지면 점수가 없어요?",
    answer: "유물이 있고 안전한 곳에서 쓰러졌으면 점수를 세요. 깊은 곳이거나 유물이 없으면 0점이에요.",
  },
  {
    id: "out-turn", group: "종료", page: 14,
    question: "먼저 나간 사람의 차례는 어떻게 해요?",
    answer: "큐브를 모두 주머니에 넣고 네 개를 뽑아요. 두 명이면 여섯 개예요.",
    detail: "나간 사람은 피해도 안 받고 카드 효과도 안 받아요.",
  },
  {
    id: "empty-bag", group: "종료", page: 12,
    question: "주머니에 큐브가 없으면요?",
    answer: "드래곤이 공격한 뒤 주머니가 비면 바로 끝나요. 남은 사람은 모두 쓰러져요.",
    detail: "던전 카드가 모자라 여섯 장을 못 채울 때도 바로 끝나요.",
  },
  {
    id: "tie", group: "종료", page: 14,
    question: "동점이면 누가 이겨요?",
    answer: "더 값진 유물을 가진 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "card-order", group: "특수 상황", page: 6,
    question: "다른 동료가 있을 때 효과가 있는 카드는 나중에 내야 해요?",
    answer: "아니요, 먼저 내도 돼요. 이번 차례에 조건이 맞으면 효과를 받아요.",
  },
  {
    id: "wraith", group: "특수 상황", page: 12,
    question: "주머니에서 망령 큐브가 나오면요?",
    answer: "모두 피해를 1씩 받아요. 큐브는 클랭크 구역으로 돌아가요.",
  },
  {
    id: "minus-clank", group: "특수 상황", page: 6,
    question: "없앨 클랭크가 모자라면 남은 만큼은 사라져요?",
    answer: "이번 차례 동안은 남아 있어요. 뒤에 클랭크가 생기면 그때 없애요.",
  },
  {
    id: "tile-stuck", group: "특수 상황", page: 9,
    question: "새 타일을 놓았는데 길을 못 지나가면요?",
    answer: "지나갈 수 있는 다른 방향으로 놓아야 해요.",
    detail: "길 중간에 카드를 얻거나 몬스터를 잡아서 모자란 이동력을 채워도 돼요.",
  },
  {
    id: "order", group: "특수 상황", page: 11,
    question: "모두 함께 하는 효과는 누구부터 해요?",
    answer: "보통은 함께 해요. 순서가 중요하면 지금 차례이거나 막 차례를 마친 사람부터 시계 방향이에요.",
  },
];
