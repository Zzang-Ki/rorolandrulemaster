import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "flip-order", group: "특수 상황", watchOut: true, page: 7,
    question: "플립 쓰리로 받는 중에 프리즈나 플립 쓰리가 또 나오면요?",
    answer: "세 장을 다 받은 다음에 처리해요.",
    detail: "그 사이에 버스트했다면 처리하지 않아요. 세컨드 찬스는 나오는 즉시 옆에 두고 바로 쓸 수 있어요.",
  },
  {
    id: "double-order", group: "점수", watchOut: true, page: 8,
    question: "×2와 +점수 카드가 같이 있으면 어떻게 계산해요?",
    answer: "숫자 카드 합을 먼저 두 배로 하고, +점수는 그다음에 더해요.",
    detail: "플립 7 보너스 15점도 두 배가 되지 않아요.",
    example: "숫자 합 20점에 ×2와 +10이 있으면 20 × 2 + 10 = 50점이에요.",
  },
  {
    id: "seven-count", group: "점수", watchOut: true, page: 5,
    question: "플립 7은 카드 일곱 장이면 돼요?",
    answer: "서로 다른 숫자 카드만 일곱 장이어야 해요.",
    detail: "액션 카드와 점수 카드는 세지 않아요. 0도 숫자 카드라서 한 장으로 세요(2쪽).",
  },
  {
    id: "second-extra", group: "특수 상황", watchOut: true, page: 7,
    question: "세컨드 찬스를 두 장 가질 수 있어요?",
    answer: "아니요, 두 번째는 아직 하고 있는 다른 사람에게 줘요.",
    detail: "줄 사람이 없거나 모두 한 장씩 갖고 있으면 버려요.",
  },

  // ── 세팅 ──
  {
    id: "deal-action", group: "세팅", page: 4,
    question: "처음 나눠 줄 때 액션 카드가 나오면요?",
    answer: "나눠 주기를 멈추고 바로 처리한 다음, 이어서 나눠 줘요.",
    detail: "그래서 시작할 때 카드가 없는 사람도, 서너 장인 사람도 있을 수 있어요.",
  },

  // ── 진행 ──
  {
    id: "target", group: "진행", page: 6,
    question: "프리즈와 플립 쓰리는 꼭 남에게 써야 해요?",
    answer: "아니요, 나를 포함해 아직 하고 있는 누구에게나 써요.",
    detail: "버스트했거나 멈춘 사람에게는 못 써요. 나만 남았으면 반드시 나에게 써요.",
  },
  {
    id: "stay-empty", group: "진행", page: 4,
    question: "카드가 한 장도 없는데 멈춰도 돼요?",
    answer: "아니요, 앞에 카드가 한 장은 있어야 멈출 수 있어요.",
  },
  {
    id: "flip-end", group: "진행", page: 9,
    question: "누가 플립 7을 하면 다른 사람은 어떻게 돼요?",
    answer: "라운드가 바로 끝나고, 저마다 앞에 놓인 카드로 점수를 계산해요.",
    detail: "버스트한 사람은 0점이에요.",
  },

  // ── 점수 ──
  {
    id: "only-plus", group: "점수", page: 8,
    question: "숫자 카드 없이 +점수 카드만 있어도 점수예요?",
    answer: "네, 적힌 만큼 받아요. ×2만 있으면 0점이에요.",
    detail: "점수 카드로는 버스트하지 않아요. 버스트하면 +점수도 모두 사라져요(1쪽).",
  },

  // ── 종료 ──
  {
    id: "end", group: "종료", page: 12,
    question: "200점이 되면 바로 이겨요?",
    answer: "아니요, 그 라운드가 끝났을 때 점수가 가장 높은 사람이 이겨요.",
    detail: "가장 높은 점수가 같을 때 어떻게 하는지는 룰북에 없어요.",
  },

  // ── 특수 상황 ──
  {
    id: "second-use", group: "특수 상황", page: 7,
    question: "세컨드 찬스를 안 쓰면 다음 라운드에 써요?",
    answer: "아니요, 라운드가 끝나면 안 썼어도 버려요.",
    detail: "같은 숫자를 받으면 세컨드 찬스와 겹친 숫자 카드를 함께 버려요.",
  },
  {
    id: "freeze", group: "특수 상황", page: 6,
    question: "프리즈를 받으면 점수를 잃어요?",
    answer: "아니요, 그때까지 모은 점수를 받고 이번 라운드에서 빠져요.",
  },
  {
    id: "flip-stop", group: "특수 상황", page: 6,
    question: "플립 쓰리는 꼭 세 장을 다 받아요?",
    answer: "버스트하거나 플립 7이 되면 거기서 멈춰요.",
    detail: "숫자, 액션, 점수 카드 모두 세 장에 들어가요.",
  },
  {
    id: "reshuffle", group: "특수 상황", page: 12,
    question: "라운드마다 카드를 다시 섞어요?",
    answer: "아니요, 더미가 떨어졌을 때만 버린 카드를 섞어요.",
    detail: "라운드 중에 떨어지면 사람들 앞에 놓인 카드는 버스트한 사람 것까지 그대로 두고 섞어요.",
  },
];
