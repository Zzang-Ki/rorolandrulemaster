import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "join", group: "진행", watchOut: true, page: 5,
    question: "다른 사람 미플이 있는 도시에 내 미플을 놓을 수 있어요?",
    answer: "바로는 못 놓지만, 따로 놓은 다음 이어 붙이면 돼요.",
    detail: "이어지지 않은 도시 조각에 미플을 놓고, 나중에 타일로 두 도시를 하나로 만들면 함께 있게 돼요. 길도 같아요.",
  },
  {
    id: "majority", group: "점수", watchOut: true, page: 5,
    question: "한 도시에 여러 사람 미플이 있으면 점수를 나눠요?",
    answer: "나누지 않아요. 미플이 가장 많은 사람만 전부 받아요.",
    detail: "가장 많은 사람이 여럿이면 모두 전부 받아요. 적은 사람은 0점이고 미플만 돌려받아요.",
  },
  {
    id: "same-turn", group: "진행", watchOut: true, page: 3,
    question: "점수를 받고 돌아온 미플을 이번 차례에 바로 놓아도 돼요?",
    answer: "아니요, 미플 놓기가 점수 계산보다 먼저예요.",
    detail: "타일 놓기, 미플 놓기, 점수 계산 순서예요. 대신 방금 놓은 미플은 그 자리에서 완성되면 바로 점수를 받아요.",
  },

  // ── 진행 ──
  {
    id: "where", group: "진행", page: 5,
    question: "전에 놓은 타일에 미플을 놓아도 돼요?",
    answer: "아니요, 방금 놓은 타일에만 1개 놓을 수 있어요.",
  },

  // ── 점수 ──
  {
    id: "others-close", group: "점수", page: 3,
    question: "다른 사람이 내 길을 완성하면 누가 점수를 받아요?",
    answer: "길에 미플이 있는 내가 받아요.",
  },
  {
    id: "many", group: "점수", page: 5,
    question: "타일 하나로 여러 곳이 완성되면요?",
    answer: "완성된 곳을 모두 계산해요.",
  },
  {
    id: "small-city", group: "점수", page: 4,
    question: "타일 두 장짜리 작은 도시도 4점이에요?",
    answer: "네, 완성한 도시는 크기와 상관없이 타일 1장에 2점이에요.",
    detail: "방패 하나마다 2점을 더해요.",
  },
  {
    id: "half", group: "점수", page: 6,
    question: "끝났을 때 완성 못 한 도시는 몇 점이에요?",
    answer: "타일 1장에 1점, 방패 1개에 1점으로 절반이에요.",
    detail: "길과 수도원은 완성했을 때와 똑같이 계산해요.",
  },
  {
    id: "field", group: "점수", page: 6,
    question: "들판은 언제 점수를 받아요?",
    answer: "게임이 끝났을 때만 받아요. 맞닿은 완성된 도시 하나에 3점이에요.",
    detail: "농부를 놓는 자세한 규칙은 룰북과 따로 있는 보충 규칙 종이에 있어요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 6,
    question: "점수가 같으면 누가 이겨요?",
    answer: "함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "no-fit", group: "특수 상황", page: 5,
    question: "뽑은 타일을 놓을 곳이 없으면요?",
    answer: "상자에 넣고 새로 뽑아요.",
    detail: "놓을 곳이 하나라도 있으면 마음에 안 들어도 놓아야 해요.",
  },
];
