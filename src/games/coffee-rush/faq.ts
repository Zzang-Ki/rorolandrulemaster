import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "pass-meeple", group: "진행", watchOut: true, page: 3,
    question: "다른 미플이 있는 칸으로 가도 돼요?",
    answer: "지나갈 수는 있지만 거기서 차례를 끝낼 수는 없어요.",
    detail: "지나가면서 그 칸의 재료는 받아요.",
  },
  {
    id: "exact", group: "진행", watchOut: true, page: 4,
    question: "컵에 재료가 더 들어 있어도 주문이 완료돼요?",
    answer: "아니요, 주문 카드의 재료와 똑같아야 해요.",
    detail: "다르면 컵과 카드를 원래 자리로 되돌려요.",
  },
  {
    id: "cup-move", group: "진행", watchOut: true, page: 4,
    question: "이미 담은 재료를 다른 컵으로 옮겨도 돼요?",
    answer: "아니요, 한번 담으면 옮길 수 없어요.",
    detail: "컵을 비울 수는 있는데, 고른 컵에 든 재료를 전부 버려야 해요.",
  },
  {
    id: "too-many", group: "진행", watchOut: true, page: 5,
    question: "주문을 두 개 완료하면 다른 사람은 몇 장을 받아요?",
    answer: "왼쪽의 두 사람이 각자 두 장씩 탭 1에 받아요.",
    detail: "바로 왼쪽 사람이 먼저 다 가져가고, 그다음 사람이 가져가요. 두 명이면 상대 혼자 받아요(8쪽).",
  },

  // ── 진행 ──
  {
    id: "move-min", group: "진행", page: 3,
    question: "이동을 안 해도 돼요?",
    answer: "적어도 한 칸은 움직여요. 한 번에서 세 번까지예요.",
    detail: "같은 칸을 여러 번 지나도 되고, 시작한 칸에서 끝내도 돼요(4쪽).",
  },
  {
    id: "rush", group: "진행", page: 4,
    question: "러시 토큰은 한 차례에 몇 개까지 써요?",
    answer: "제한이 없어요. 하나에 한 칸씩 더 움직이고 재료도 받아요.",
  },
  {
    id: "upgrade-when", group: "진행", page: 3,
    question: "업그레이드는 언제 켜요?",
    answer: "내 차례를 시작할 때만 켤 수 있어요. 완료한 주문 3장을 버려요.",
    detail: "켜자마자 이번 차례부터 써요. 버린 주문은 점수가 되지 않아요.",
  },
  {
    id: "penalty", group: "진행", page: 5,
    question: "밀려난 주문은 어떻게 돼요?",
    answer: "벌점 카드가 되고, 그 수만큼 러시 토큰을 받아요.",
    detail: "차례 끝에 주문을 한 탭씩 내릴 때, 탭 4에 있던 카드가 밀려나요.",
  },

  // ── 종료 ──
  {
    id: "deck-out", group: "종료", page: 5,
    question: "받을 주문 카드가 모자라면요?",
    answer: "왼쪽 사람부터 남은 만큼 받고, 게임이 끝날 준비를 해요.",
    detail: "선 토큰을 CLOSED로 뒤집어요. 선의 오른쪽 사람이 차례를 마치면 끝나요(6쪽).",
  },
  {
    id: "five-penalty", group: "종료", page: 6,
    question: "벌점 카드 5장이면 바로 끝나요?",
    answer: "아니요, 선의 오른쪽 사람이 차례를 마칠 때까지 하고 끝나요.",
    detail: "벌점 카드 5장을 모은 사람도 점수가 가장 높으면 이겨요.",
  },
  {
    id: "tie", group: "종료", page: 6,
    question: "평점이 같으면 누가 이겨요?",
    answer: "완료한 주문 카드가 많은 사람이에요.",
    detail: "그것도 같으면 러시 토큰이 많은 사람, 그래도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "short", group: "특수 상황", page: 3,
    question: "공급처에 재료가 모자라면요?",
    answer: "남아 있는 만큼만 받아요.",
  },
  {
    id: "stack", group: "특수 상황", page: 7,
    question: "두 배 업그레이드가 겹치면 어떻게 돼요?",
    answer: "효과가 겹쳐서 네 배가 돼요.",
    example: "미플 두 배와 모서리 두 배를 켜고, 다른 미플이 있는 모서리 칸으로 가면 재료를 4개 받아요.",
  },
  {
    id: "two-player", group: "특수 상황", page: 8,
    question: "두 명이면 뭐가 달라요?",
    answer: "미플이 두 개지만 한 차례에 하나만 움직여요.",
    detail: "주문은 차례를 마칠 때마다 탭 1에 한 장씩 더 받아요. 미플 두 배는 내 미플이 있는 칸에서도 통해요. 선이 끝나는 조건을 채우면 상대가 한 번 더 하고, 상대가 채우면 바로 끝나요.",
  },
];
