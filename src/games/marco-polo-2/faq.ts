import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "blue-brown", group: "진행", watchOut: true, page: 14,
    question: "다른 사람 주사위가 있는 칸에도 놓을 수 있어요?",
    answer: "파란 칸은 돼요. 갈색 칸은 안 돼요.",
    detail: "파란 칸은 내가 놓는 주사위 가운데 가장 낮은 값만큼 돈을 내요. 이미 놓인 주사위의 값은 상관없어요.",
  },
  {
    id: "same-color", group: "진행", watchOut: true, page: 6,
    question: "한 라운드에 같은 칸을 두 번 써도 돼요?",
    answer: "아니요, 내 색 주사위는 한 칸에 한 번만 놓아요. 검은색 주사위만 쓰면 또 돼요(14쪽).",
    detail: "서책의 네 칸과 여행의 세 칸은 저마다 다른 칸이에요. 특별 도시의 두 칸은 한 칸으로 봐요(11쪽).",
  },
  {
    id: "first-player", group: "진행", watchOut: true, page: 14,
    question: "다음 라운드는 누가 먼저 해요?",
    answer: "이번 라운드에 쓴 여행 칸 가운데 가장 위 칸을 마지막에 쓴 사람이에요.",
    detail: "아무도 여행하지 않았으면 선이 그대로예요.",
  },
  {
    id: "travel-toll", group: "진행", watchOut: true, page: 8,
    question: "여행하면서 받은 보상으로 통행료를 내도 돼요?",
    answer: "아니요, 지나갈 길의 통행료를 먼저 모두 내고 움직여요.",
  },
  {
    id: "jade", group: "특수 상황", watchOut: true, page: 14,
    question: "비취로 돈이나 낙타를 대신 내도 돼요?",
    answer: "네, 비취 하나를 주화 한 닢이나 낙타 한 마리로 써요.",
    detail: "비단, 후추, 금괴를 대신할 수는 없어요.",
  },

  // ── 진행 ──
  {
    id: "extra-when", group: "진행", page: 12,
    question: "추가 행동은 기본 행동 중간에 해도 돼요?",
    answer: "아니요, 기본 행동의 앞이나 뒤에만 해요. 횟수는 마음대로예요.",
    detail: "검은색 주사위를 사 오는 것만 한 차례에 한 번이에요.",
  },
  {
    id: "adjust", group: "진행", page: 13,
    question: "주사위 1을 6으로 내릴 수 있어요?",
    answer: "아니요, 1에서 6으로도 6에서 1로도 못 바꿔요.",
  },
  {
    id: "favor", group: "진행", page: 7,
    question: "칸의 총애에는 아무 주사위나 놓아요?",
    answer: "바로 왼쪽 주사위와 같거나 더 커야 해요. 네 칸이 차면 그 라운드는 끝이에요.",
  },
  {
    id: "travel-post", group: "진행", page: 9,
    question: "지나간 도시에도 교역소를 놓아요?",
    answer: "아니요, 도착한 도시에만 놓아요. 맨 위 여행 칸을 썼을 때만 지나간 도시 하나에 더 놓아요.",
    detail: "한 도시에 내 교역소는 하나예요. 오아시스에는 놓지 않아요.",
  },
  {
    id: "city-card-when", group: "진행", page: 8,
    question: "교역소를 놓은 도시의 카드는 바로 써요?",
    answer: "아니요, 다음 내 차례부터 써요. 도시 보너스는 바로 받아요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 15,
    question: "동점이면 누가 이겨요?",
    answer: "낙타가 더 많은 사람이 이겨요. 그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "black-mix", group: "특수 상황", page: 14,
    question: "검은색 주사위를 내 주사위와 섞어 쓰면 또 놓을 수 있어요?",
    answer: "아니요, 내 주사위가 하나라도 섞이면 이미 쓴 칸에는 못 놓아요.",
  },
  {
    id: "pouch", group: "특수 상황", page: 13,
    question: "주사위가 하나만 남았을 때 돈주머니에 써도 돼요?",
    answer: "네, 그러면 기본 행동 없이 차례가 끝나요.",
    detail: "주사위가 더 남아 있으면 이번 차례의 기본 행동도 꼭 해야 해요.",
  },
  {
    id: "low-dice", group: "특수 상황", page: 14,
    question: "주사위가 너무 낮게 나오면요?",
    answer: "합이 15보다 작으면 모자란 만큼 돈이나 낙타를 받아요. 섞어 받아도 돼요.",
  },
  {
    id: "contract-full", group: "특수 상황", page: 10,
    question: "계약서 두 칸이 찼는데 새 계약서를 가져오려면요?",
    answer: "가진 계약서를 먼저 버려서 칸을 비워요.",
    detail: "새로 가져온 계약서를 바로 버릴 수는 없어요.",
  },
  {
    id: "no-post", group: "특수 상황", page: 9,
    question: "교역소를 다 썼는데 또 놓아야 하면요?",
    answer: "이미 놓은 내 교역소 하나를 옮겨 놓아요.",
  },
];
