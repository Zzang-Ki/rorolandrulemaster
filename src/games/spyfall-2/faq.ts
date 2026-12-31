import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "stopped-guess", group: "진행", watchOut: true, page: 7,
    question: "지목 투표 중에 스파이가 장소를 말해도 돼요?",
    answer: "아니요, 다른 사람이 시계를 멈췄으면 이미 늦었어요.",
    detail: "이때 모두가 스파이를 지목하면 스파이가 져요.",
  },
  {
    id: "ask-back", group: "진행", watchOut: true, page: 3,
    question: "나에게 물어본 사람에게 바로 되물어도 돼요?",
    answer: "아니요, 방금 물어본 사람만 빼고 아무에게나 물어봐요.",
    detail: "한 번 물은 질문에 이어서 더 캐묻는 것도 안 돼요.",
  },
  {
    id: "unanimous", group: "진행", watchOut: true, page: 6,
    question: "지목은 과반수면 돼요?",
    answer: "아니요, 지목당한 사람을 뺀 모두가 찬성해야 해요.",
    detail: "스파이가 두 명이면 두 사람까지 손을 안 들어도 성공이에요. 한 명이라도 모자라면 시계를 다시 켜고 이어서 해요.",
  },
  {
    id: "wrong", group: "종료", watchOut: true, page: 6,
    question: "모두가 엉뚱한 사람을 지목하면요?",
    answer: "라운드가 바로 끝나고 스파이가 이겨요.",
  },

  // ── 진행 ──
  {
    id: "accuse-once", group: "진행", page: 6,
    question: "지목은 몇 번이나 할 수 있어요?",
    answer: "한 사람이 한 라운드에 한 번이에요.",
    detail: "스파이도 의심을 돌리려고 지목할 수 있어요.",
  },
  {
    id: "vote-talk", group: "진행", page: 6,
    question: "투표할 때 왜 의심하는지 말해도 돼요?",
    answer: "아니요, 투표 중에는 이야기하지 않아요.",
    detail: "이유를 말하다가 스파이에게 장소를 알려 줄 수 있어서예요.",
  },
  {
    id: "role", group: "진행", page: 6,
    question: "카드에 적힌 역할대로 연기해야 해요?",
    answer: "하기 전에 다 같이 정해요. 처음 몇 판은 안 하는 게 좋아요.",
  },

  // ── 점수 ──
  {
    id: "one-found", group: "점수", page: 6,
    question: "스파이 두 명 가운데 한 명만 들키면요?",
    answer: "스파이가 진 것이고, 안 들킨 스파이는 일반인처럼 점수를 받아요.",
  },
  {
    id: "first-accuser", group: "점수", page: 8,
    question: "스파이를 찾아낸 보너스 1점은 누가 받아요?",
    answer: "그 스파이를 가장 먼저 지목했던 사람이에요.",
    detail: "그때는 만장일치가 안 됐고 나중에 다른 사람의 투표로 들켰어도, 처음 지목한 사람이 받아요.",
  },

  // ── 종료 ──
  {
    id: "time-up", group: "종료", page: 6,
    question: "시간이 다 되면 어떻게 해요?",
    answer: "딜러부터 시계 방향으로 한 명씩 투표해요.",
    detail: "만장일치로 뽑힌 사람이 카드를 공개하고 끝나요. 끝까지 아무도 안 뽑히면 스파이가 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "second-spy", group: "특수 상황", page: 7,
    question: "스파이가 두 명일 때 한 명이 장소를 말하면요?",
    answer: "다른 스파이도 카드를 공개하고 장소를 말해야 해요.",
    detail: "같은 곳을 말해도 되고 다른 곳을 말해도 돼요. 한 명만 맞아도 스파이가 이겨요.",
  },
  {
    id: "know", group: "특수 상황", page: 8,
    question: "스파이 두 명은 서로를 알아요?",
    answer: "아니요, 보통은 서로 몰라요.",
    detail: "서로 알고 하는 \"옛 친구\" 변형이 있어요. 그때는 라운드 중간의 투표로 한 명이 들키면 두 스파이 모두 점수를 못 받아요.",
  },
];
