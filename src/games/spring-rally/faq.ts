import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "who-wins", group: "진행", watchOut: true, page: 4,
    question: "색이 섞여 나오면 누가 이겨요?",
    answer: "가장 늦게 나온 새 색에서 숫자가 가장 큰 사람이 이겨요.",
    detail: "색이 둘이면 두 번째로 나온 색, 셋이면 세 번째로 나온 색이에요.",
  },
  {
    id: "follow", group: "진행", watchOut: true, page: 4,
    question: "다른 색이 이미 나왔으면 아무 색이나 내도 돼요?",
    answer: "아니요, 첫 카드의 색이 있으면 그 색을 내야 해요.",
  },
  {
    id: "move-count", group: "진행", watchOut: true, page: 4,
    question: "이기면 내가 낸 숫자만큼 가요?",
    answer: "아니요, 이번에 나온 카드 가운데 가장 작은 숫자만큼 가요.",
    detail: "색은 상관없어요. 다른 차는 뛰어넘고 그 칸은 세지 않아요.",
  },

  // ── 진행 ──
  {
    id: "motor-part", group: "진행", page: 4,
    question: "모터를 조금만 써도 돼요?",
    answer: "아니요, 쓰면 전부 쓰고 0으로 돌려요.",
    detail: "라운드 중에는 이긴 사람만 쓸 수 있고, 안 쓰고 아껴도 돼요.",
  },
  {
    id: "next-first", group: "진행", page: 6,
    question: "다음 라운드는 누가 먼저 해요?",
    answer: "맨 앞에 있는 차의 주인이 먼저 해요.",
    detail: "라운드 안에서는 방금 이긴 사람이 먼저 내요.",
  },

  // ── 종료 ──
  {
    id: "finish", group: "종료", page: 6,
    question: "라운드 끝에 여러 명이 두 바퀴를 다 돌 수 있으면요?",
    answer: "먼저 결승선을 두 번째로 지난 사람이 바로 이기고 끝나요.",
    detail: "남은 사람은 모터를 쓰지 못해요. 그래서 뒤에 있는 차가 먼저 움직이는 게 중요해요.",
  },
  {
    id: "nobody", group: "종료", page: 6,
    question: "세 라운드가 끝나도 두 바퀴를 돈 사람이 없으면요?",
    answer: "맨 앞에 있는 차가 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "hill", group: "특수 상황", page: 5,
    question: "언덕 칸을 지나가기만 해도 미끄러져요?",
    answer: "아니요, 이동이 언덕 칸에서 끝났을 때만이에요.",
    detail: "파란 내리막이면 언덕 다음의 첫 빈칸으로, 빨간 오르막이면 언덕 앞의 마지막 빈칸으로 가요.",
  },
  {
    id: "hill-motor", group: "특수 상황", page: 5,
    question: "언덕에서 미끄러진 다음에 모터를 써도 돼요?",
    answer: "아니요, 모터까지 합친 칸을 다 움직인 다음에 언덕을 확인해요.",
  },
  {
    id: "round-end", group: "특수 상황", page: 6,
    question: "라운드 끝에 모터는 누가 먼저 써요?",
    answer: "가장 뒤에 있는 차부터 차례로 써요.",
    detail: "아직 출발 칸에 있는 사람들끼리는 선에게서 시계 방향으로 가까운 사람부터예요.",
  },
  {
    id: "lap", group: "특수 상황", page: 6,
    question: "한 바퀴를 돌면 모터가 0이 돼요?",
    answer: "아니요, 숫자판을 빨간 면으로 바꿀 뿐 숫자는 그대로예요.",
  },
];
