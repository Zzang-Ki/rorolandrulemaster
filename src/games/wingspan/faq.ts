import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "brown-order", group: "진행", watchOut: true, page: 7,
    question: "갈색 능력은 어느 새부터 써요?",
    answer: "오른쪽 새부터 왼쪽으로 하나씩 써요. 쓰기 싫은 능력은 건너뛰어도 돼요.",
    detail: "칸의 먹이나 알, 카드를 먼저 받고 나서 새 능력을 써요.",
  },
  {
    id: "play-power", group: "진행", watchOut: true, page: 6,
    question: "새를 놓으면 그 줄의 갈색 능력도 써요?",
    answer: "아니요, 방금 놓은 새의 \"놓을 때\" 능력만 써요.",
    detail: "갈색 능력은 먹이 얻기, 알 낳기, 새 카드 뽑기를 할 때만 써요.",
  },
  {
    id: "pink", group: "특수 상황", watchOut: true, page: 10,
    question: "분홍색 능력은 한 바퀴에 몇 번 써요?",
    answer: "한 번만 써요. 내 차례가 끝나고 다시 돌아올 때까지예요.",
    detail: "다른 사람 차례에만 써요. 조건이 맞으면 상대에게 알려 주세요.",
  },
  {
    id: "reroll", group: "특수 상황", watchOut: true, page: 7,
    question: "모이통에 같은 그림만 남으면 다시 굴려요?",
    answer: "먹이를 얻기 바로 전에 다시 굴려도 돼요. 안 굴려도 돼요.",
    detail: "주사위가 하나만 남았을 때도 돼요. 비어 있으면 다섯 개를 모두 굴려요. 그림 두 개가 함께 있는 면은 다른 그림으로 봐요.",
  },
  {
    id: "two-for-one", group: "진행", watchOut: true, page: 6,
    question: "필요한 먹이가 없으면 다른 먹이로 내도 돼요?",
    answer: "네, 아무 먹이 두 개를 원하는 먹이 하나로 쳐요.",
    detail: "새를 놓는 비용을 낼 때만 돼요. 새에 저장된 먹이는 쓸 수 없어요.",
  },

  // ── 진행 ──
  {
    id: "either", group: "진행", page: 7,
    question: "주사위에 먹이가 두 개 그려져 있으면 둘 다 받아요?",
    answer: "아니요, 둘 가운데 하나만 골라요.",
  },
  {
    id: "trade", group: "진행", page: 7,
    question: "교환 보너스는 여러 번 써도 돼요?",
    answer: "아니요, 한 차례에 하나만 바꿔요. 안 해도 돼요.",
  },
  {
    id: "egg-cost", group: "진행", page: 6,
    question: "새를 놓을 때 내는 알은 어디서 가져와요?",
    answer: "내 새 위에 있는 알을 내요. 두세 번째 칸은 하나, 네다섯 번째 칸은 두 개예요.",
  },
  {
    id: "tray", group: "진행", page: 9,
    question: "진열대에서 가져가면 바로 채워요?",
    answer: "아니요, 내 차례가 끝날 때 채워요.",
    detail: "라운드가 끝나면 남은 카드를 모두 버리고 새로 세 장을 깔아요.",
  },

  // ── 점수 ──
  {
    id: "star-nest", group: "점수", page: 8,
    question: "별 모양 둥지는 어떤 둥지로 쳐요?",
    answer: "모든 둥지로 쳐요. 목표와 보너스 카드, 능력에 다 들어가요.",
  },
  {
    id: "goal-tie", group: "점수", page: 11,
    question: "라운드 목표에서 같은 수면 점수는요?",
    answer: "그 순위와 다음 순위의 점수를 더해 나눠요. 소수점 아래는 버려요.",
    detail: "둘이 1위면 2위는 비우고 다음 사람은 3위예요. 하나도 없으면 점수를 못 받아요.",
    example: "5점, 2점, 1점일 때 둘이 1위면 3점씩 받아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 5,
    question: "동점이면 누가 이겨요?",
    answer: "남은 먹이 토큰이 많은 사람이 이겨요. 그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "egg-full", group: "특수 상황", page: 8,
    question: "알을 놓을 자리가 모자라면요?",
    answer: "남는 알은 버려요. 새마다 적힌 수까지만 놓을 수 있어요.",
    detail: "알을 여러 새에 나눠 놓아도, 한 새에 몰아 놓아도 돼요.",
  },
];
