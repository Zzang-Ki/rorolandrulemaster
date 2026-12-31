import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "order", group: "진행", watchOut: true, page: 4,
    question: "카드는 동시에 고르는데 효과도 동시에 써요?",
    answer: "아니요, 고르기만 동시에 해요. 효과는 시작 플레이어부터 시계 방향으로 한 명씩 써요.",
    detail: "한 사람이 놓기, 이동, 마나 얻기를 모두 마치면 다음 사람이 해요. 그래서 앞사람이 놓은 버섯이 내 이동에 영향을 줘요.",
  },
  {
    id: "others", group: "진행", watchOut: true, page: 6,
    question: "다른 사람의 버섯에 멈추면 누가 마나를 받아요?",
    answer: "버섯 주인이 받고, 나도 같은 종류의 버섯이 있으면 내 버섯으로 받아요.",
    detail: "내 마을에 여러 개 있으면 하나를 골라요. 하나도 없으면 나는 못 받아요.",
  },
  {
    id: "stack-step", group: "진행", watchOut: true, page: 5,
    question: "겹쳐 놓은 버섯은 한 칸이에요, 여러 칸이에요?",
    answer: "몇 장이 겹쳐 있어도 한 칸이에요.",
  },
  {
    id: "spring", group: "특수 상황", watchOut: true, page: 7,
    question: "샘물버섯에 멈추면 마나를 받아요?",
    answer: "아니요, 멈추지 않고 지나갈 때만 받아요.",
    detail: "내 요정이든 남의 요정이든 내 샘물버섯을 지나갈 때마다 받아요.",
  },

  // ── 진행 ──
  {
    id: "between", group: "진행", page: 5,
    question: "새 버섯을 버섯들 사이에 끼워 넣어도 돼요?",
    answer: "아니요, 맨 왼쪽이나 맨 오른쪽에만 놓아요.",
    detail: "같은 종류가 이미 있어도 겹치지 않고 새로 심어도 돼요.",
  },
  {
    id: "max", group: "진행", page: 5,
    question: "버섯은 몇 장까지 겹쳐요?",
    answer: "한 버섯에 네 장까지예요. 버섯의 개수에는 제한이 없어요.",
  },
  {
    id: "spring-move", group: "진행", page: 5,
    question: "샘물버섯에 적힌 숫자 세 개는 뭐예요?",
    answer: "놓을 때 이동 횟수를 셋 가운데 하나로 골라요.",
  },
  {
    id: "seventh", group: "진행", page: 4,
    question: "마지막 한 장은 어떻게 해요?",
    answer: "라운드마다 여섯 장만 쓰고 일곱 번째 카드는 상자에 넣어요.",
  },
  {
    id: "first-player", group: "진행", page: 4,
    question: "시작 플레이어는 언제 바뀌어요?",
    answer: "차례가 끝날 때마다 남은 카드와 함께 타일을 왼쪽으로 넘겨요.",
  },

  // ── 점수 ──
  {
    id: "twenty", group: "점수", page: 6,
    question: "20마나는 언제 점수로 바꿔요?",
    answer: "20마나가 되는 즉시 내고 1점을 올려요. 남는 마나는 그대로 둬요.",
  },
  {
    id: "goal", group: "점수", page: 8,
    question: "목표를 이룬 다음 조건이 깨지면 점수를 잃어요?",
    answer: "아니요, 한번 받은 점수는 그대로예요.",
    detail: "목표 카드는 선택 규칙이에요. 목표마다 한 번만 이룰 수 있고, 한 차례에 여러 개를 이뤄도 돼요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 8,
    question: "점수가 같으면 누가 이겨요?",
    answer: "앞에 마나가 가장 많이 남은 사람이 이겨요.",
    detail: "그것도 같으면 함께 이겨요.",
  },
];
