import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "talk", group: "진행", watchOut: true, page: 2,
    question: "문제 내는 팀은 말을 해도 돼요?",
    answer: "정답에 가까워졌을 때 \"맞아\"라는 말만 할 수 있어요.",
    detail: "그 밖에 직접 알려 주는 말이나 몸짓은 안 돼요. 문제를 고를 때 손가락 위치로 정답이 보이지 않게 하세요.",
  },
  {
    id: "guess", group: "진행", watchOut: true, page: 2,
    question: "정답은 차례대로 말해요? 한 번만 말할 수 있어요?",
    answer: "아니요, 누구든 언제든 몇 번이든 말할 수 있어요. 틀려도 벌은 없어요.",
  },
  {
    id: "green", group: "진행", watchOut: true, page: 1,
    question: "초록 물음표 말은 어디에 놓아요?",
    answer: "정답을 가장 잘 나타내는 중요한 개념 하나에 맨 먼저 놓아요.",
    detail: "다른 색 느낌표 말은 설명을 덧붙일 때만 써요. 색을 나누면 어떤 색이 어디에 딸린 설명인지 덜 헷갈려요.",
  },
  {
    id: "who-scores", group: "점수", watchOut: true, page: 2,
    question: "맞히면 누가 몇 점을 받아요?",
    answer: "가장 먼저 맞힌 사람이 2점, 문제를 낸 두 사람은 1점씩이에요.",
  },

  // ── 진행 ──
  {
    id: "clear", group: "진행", page: 2,
    question: "놓은 말과 육면체를 치워도 돼요?",
    answer: "네, 싹 치우고 새로 해도 되고, 순서를 보여 주려고 뺐다가 다시 놓아도 돼요.",
    detail: "개수 제한도 없어요. 둘이 번갈아 놓을 필요도 없어요.",
  },
  {
    id: "icon", group: "진행", page: 2,
    question: "아이콘은 참조표에 적힌 뜻으로만 써야 해요?",
    answer: "아니요, 참조표는 예시예요. 서로 통하면 다른 뜻으로 써도 돼요.",
    example: "추위 아이콘으로 겨울을 나타낼 수도 있어요(3쪽).",
  },

  // ── 점수 ──
  {
    id: "level", group: "점수", page: 2,
    question: "어려운 문제를 맞히면 점수를 더 받아요?",
    answer: "아니요, 난이도와 상관없이 같아요.",
    detail: "원하면 어려운 문제에 1~2점을 더 주기로 정하고 해도 된다고 나와 있어요.",
  },

  // ── 종료 ──
  {
    id: "end", group: "종료", page: 2,
    question: "언제 끝나요?",
    answer: "2점 토큰 12개가 다 떨어지면 바로 끝나요. 점수가 가장 많은 사람이 이겨요.",
    detail: "동점일 때 어떻게 할지는 룰북에 나와 있지 않아요.",
  },

  // ── 특수 상황 ──
  {
    id: "nobody", group: "특수 상황", page: 2,
    question: "아무도 못 맞히면요?",
    answer: "한참 지나면 도와줄 사람 한 명을 더 뽑아 힌트를 다시 만들어요. 그래도 못 맞히면 이번에는 모두 0점이에요.",
  },
];
