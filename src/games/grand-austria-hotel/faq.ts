import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "pass", group: "진행", watchOut: true, page: 10,
    question: "원하는 주사위가 없으면 차례를 건너뛰어도 돼요?",
    answer: "네, 차례를 잃는 게 아니라 주사위를 다시 굴릴 때까지 미뤄요.",
    detail: "나머지가 모두 두 차례를 마치거나 넘기면 주사위 하나를 휴지통에 버리고 남은 것을 다시 굴려요. 번호가 가장 작은 사람부터 다시 골라요.",
  },
  {
    id: "food-free", group: "진행", watchOut: true, page: 7,
    question: "음식을 손님에게 놓을 때 늘 돈을 내요?",
    answer: "아니요, 방금 얻은 음식은 공짜로 바로 놓아요. 주방에 둔 것을 옮길 때만 내요.",
    detail: "1크로네에 세 개까지 옮겨요. 한 번 올린 음식은 다른 손님에게 못 옮겨요(8쪽).",
  },
  {
    id: "cake-max", group: "진행", watchOut: true, page: 7,
    question: "케이크만 골라 가져와도 돼요?",
    answer: "아니요, 케이크는 슈트루델보다 많이 못 가져와요. 같은 수까지는 돼요.",
    detail: "음료도 똑같아요. 커피는 와인보다 많을 수 없어요.",
  },
  {
    id: "extra-when", group: "진행", watchOut: true, page: 8,
    question: "추가 행동은 언제 할 수 있어요?",
    answer: "내 차례라면 언제든, 몇 번이든 해요. 다른 행동을 하는 도중에만 안 돼요.",
    detail: "손님을 데려오기 전에 다른 손님을 객실로 보내 자리를 비워도 돼요.",
  },
  {
    id: "emperor-penalty", group: "점수", watchOut: true, page: 11,
    question: "황제 타일의 벌칙이 둘이면 골라도 돼요?",
    answer: "아니요, 왼쪽 벌칙을 다 받을 수 있으면 그걸 받아야 해요. 모자랄 때만 오른쪽으로 점수를 잃어요.",
    detail: "마커를 뒤로 옮긴 다음 0번 칸이면 벌칙, 3 이상이면 보상이에요. 1과 2는 아무 일도 없어요.",
  },

  // ── 진행 ──
  {
    id: "two-turn", group: "진행", page: 10,
    question: "마지막 순서인 사람은 두 번 연달아 해요?",
    answer: "네, 순서 타일의 번호대로 하니까 연달아 할 수 있어요.",
  },
  {
    id: "power-buy", group: "진행", page: 6,
    question: "1크로네를 여러 번 내서 행동력을 더 올려도 돼요?",
    answer: "아니요, 한 차례에 한 번만 올릴 수 있어요.",
  },
  {
    id: "green", group: "진행", page: 9,
    question: "초록 손님은 어느 방에 묵어요?",
    answer: "아무 색 방이나 돼요. 다른 손님은 테이블보와 같은 색 방에만 묵어요.",
  },

  // ── 점수 ──
  {
    id: "emperor-order", group: "점수", page: 11,
    question: "황제 점수는 누구부터 해요?",
    answer: "보통은 모두 함께 해요. 순서가 중요하면 그 라운드의 선부터 시계 방향이에요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 12,
    question: "동점이면 누가 이겨요?",
    answer: "남은 돈과 주방에 남은 음식을 더한 수가 많은 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "no-table", group: "특수 상황", page: 6,
    question: "카페에 빈자리가 없으면 손님을 못 데려와요?",
    answer: "네, 먼저 주문이 끝난 손님을 객실로 보내 자리를 비우세요.",
    detail: "한 차례에 데려오는 손님은 한 명까지예요. 안 데려와도 돼요.",
  },
  {
    id: "reward-order", group: "특수 상황", page: 9,
    question: "손님 보상과 그룹 보너스 중 무엇을 먼저 받아요?",
    answer: "내가 정해요. 손님 보상 바로 앞이나 바로 뒤에 그룹 보너스를 받아요.",
    detail: "손님 카드는 보상을 받기 전에 치워요. 그래야 새 손님을 데려오는 보상에 그 자리를 쓸 수 있어요. 보상은 일부만 받아도 돼요.",
  },
  {
    id: "six", group: "특수 상황", page: 8,
    question: "6번 칸으로 다른 행동을 따라 할 때 행동력은 얼마예요?",
    answer: "6번 칸에 있는 주사위 수예요. 고른 칸의 주사위 수가 아니에요.",
    detail: "고른 칸에 주사위가 없어도 돼요. 1크로네를 내고 하고, 1크로네를 더 내면 행동력이 1 올라요.",
  },
  {
    id: "money-max", group: "특수 상황", page: 7,
    question: "돈이 20을 넘으면 어떻게 돼요?",
    answer: "20에서 멈추고 나머지는 사라져요.",
    detail: "황제 트랙은 달라요. 끝인 13에서 더 가면 한 칸마다 1점을 받아요.",
  },
  {
    id: "goal-emperor", group: "특수 상황", page: 19,
    question: "황제 보상으로 목표를 채우면 바로 달성해요?",
    answer: "아니요, 다음 내 차례에 달성해요. 마지막 라운드라면 달성할 수 없어요.",
  },
];
