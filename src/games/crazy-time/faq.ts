import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "overload", group: "특수 상황", watchOut: true, page: 2,
    question: "카드 한 장에 법칙 두 개가 동시에 걸리면 뭐부터 해요?",
    answer: "아무것도 안 해요. 두 개 이상 걸리면 모두 무효예요.",
    detail: "다음 사람은 하던 방향대로 평범하게 시각을 외쳐요. 새로 추가한 법칙도 똑같아요.",
    example: "3시를 외치고 3시 모래시계 카드가 나오면, 손도 안 치고 방향도 안 바뀌어요. 다음은 4시예요.",
  },
  {
    id: "last-player", group: "특수 상황", watchOut: true, page: 2,
    question: "실수를 늦게 알아챘으면 누가 벌점을 받아요?",
    answer: "실수한 사람이 아니라 마지막으로 차례를 한 사람이 받아요.",
  },
  {
    id: "wrong-stop", group: "진행", watchOut: true, page: 2,
    question: "\"정지!\"를 외쳤는데 실수가 아니었으면요?",
    answer: "외친 사람이 벌점을 받아요.",
  },
  {
    id: "flip", group: "진행", watchOut: true, page: 2,
    question: "카드 먼저 봐도 돼요?",
    answer: "아니요, 시각을 먼저 외치고 카드를 펼쳐요. 다른 사람이 먼저 보이도록 바깥쪽으로 펼쳐요.",
  },
  {
    id: "two-stay", group: "특수 상황", watchOut: true, page: 2,
    question: "경기에서 이긴 사람이 너무 많으면요?",
    answer: "자리에 남는 사람이 두 명이 안 되면, 아무도 시간 토큰을 못 받고 나가지도 않아요.",
  },

  // ── 진행 ──
  {
    id: "hourglass", group: "진행", page: 2,
    question: "모래시계가 또 나오면요?",
    answer: "나올 때마다 방향이 다시 바뀌어요. 1시에서 거꾸로 가면 12시예요.",
  },
  {
    id: "slap", group: "진행", page: 2,
    question: "손은 언제 쳐요?",
    answer: "외친 시각과 펼친 카드의 시각이 딱 같을 때요. 가장 늦게 친 사람이 벌점을 받아요.",
    detail: "\"몇 시 반\"이나 12를 넘는 숫자를 외친 경우에는 치지 않아요.",
  },
  {
    id: "restart", group: "진행", page: 2,
    question: "벌점을 받은 다음에는 누가 이어서 해요?",
    answer: "벌점을 받은 사람이 \"1시\"부터 다시 시작해요. 펼친 카드는 각자 더미 밑에 넣어요.",
  },
  {
    id: "name-only", group: "진행", page: 1,
    question: "나갔다 온 사람에게 새 법칙을 알려 줘요?",
    answer: "이름만 알려 줘요. 내용은 보면서 스스로 맞혀야 해요.",
    detail: "이름은 규칙이 바로 드러나지 않게 지어요. 카드는 법칙을 아는 사람만 다시 볼 수 있어요.",
  },

  // ── 점수 ──
  {
    id: "tie", group: "점수", page: 1,
    question: "최종 점수가 같으면 누가 이겨요?",
    answer: "4경기에서 벌점을 더 적게 받은 사람이 이겨요.",
    detail: "1~3경기에서 받은 시간을 더하고 4경기 벌점만 빼요. 앞 경기의 벌점은 빼지 않아요.",
  },

  // ── 종료 ──
  {
    id: "end-round", group: "종료", page: 2,
    question: "경기는 언제 끝나요?",
    answer: "벌점 토큰을 다 나눠 주면 끝나요. 보라색 면은 경기마다 12개예요.",
    detail: "파란색 면은 경기 순서대로 6, 8, 10, 12개를 써요(1쪽).",
  },

  // ── 특수 상황 ──
  {
    id: "stall", group: "특수 상황", page: 2,
    question: "누가 할 일을 안 하고 멈춰 있으면요?",
    answer: "아무나 1초에 한 글자씩 \"째깍째깍\" 하고 세요. 다 셀 때까지 안 하면 그 사람이 벌점을 받아요.",
  },
  {
    id: "sit-talk", group: "특수 상황", page: 1,
    question: "팀전에서 앉은 사람이 말해도 돼요?",
    answer: "아니요, 말하면 그 팀이 벌점을 받아요. 귓속말은 괜찮아요.",
    detail: "앉은 사람은 카드를 펼치고 손을 치고, 선 사람은 시각과 \"정지!\"를 외쳐요. 경기마다 역할을 바꿔요.",
  },
];
