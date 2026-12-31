import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "seven-half", group: "특수 상황", watchOut: true, page: 3,
    question: "7이 나오면 카드를 몇 장 버려요?",
    answer: "자원 카드가 8장 이상이면 절반을 버려요. 홀수면 버림이에요.",
    detail: "주사위를 굴린 사람까지 모두 해당돼요. 발전 카드는 세지도 버리지도 않아요.",
    example: "9장이면 4장을 버려요.",
  },
  {
    id: "seven-order", group: "특수 상황", watchOut: true, page: 3,
    question: "7이 나오면 버리기와 도둑 가운데 뭐가 먼저예요?",
    answer: "모두 카드를 버린 다음에 도둑을 옮기고 한 장을 뺏어요.",
    detail: "아무도 자원을 받지 않아요. 도둑은 꼭 다른 땅으로 옮겨야 하고, 그다음에 거래와 건설을 이어서 해요.",
  },
  {
    id: "dev-when", group: "진행", watchOut: true, page: 3,
    question: "산 발전 카드를 바로 써도 돼요?",
    answer: "아니요, 다음 내 차례부터 써요. 한 차례에 한 장만 쓸 수 있어요.",
    detail: "주사위를 던지기 전에 써도 돼요. 승점 카드만은 산 차례에 바로 공개해 이길 수 있어요.",
  },
  {
    id: "vp-card", group: "종료", watchOut: true, page: 3,
    question: "방금 산 승점 카드로 10점이 되면 바로 이겨요?",
    answer: "네, 내 차례라면 바로 공개하고 이겨요.",
    detail: "승점 카드는 그때까지 숨겨 둬요.",
  },

  // ── 세팅 ──
  {
    id: "second-res", group: "세팅", source: "영어 룰북(5판) 12쪽",
    question: "땅을 섞어서 할 때 시작 자원은 어느 마을에서 받아요?",
    answer: "두 번째로 놓은 마을 둘레의 땅에서 한 장씩 받아요.",
    detail: "첫 마을은 시계 방향, 두 번째 마을은 반대 방향으로 놓아요. 그래서 마지막 사람이 두 개를 잇따라 놓아요.",
  },

  // ── 진행 ──
  {
    id: "trade-who", group: "진행", page: 2,
    question: "내 차례가 아닌 사람끼리 거래해도 돼요?",
    answer: "아니요, 지금 차례인 사람과만 거래할 수 있어요.",
  },
  {
    id: "distance", group: "진행", page: 2,
    question: "마을은 얼마나 떨어뜨려 지어요?",
    answer: "바로 옆 교차점에 마을이나 도시가 없어야 해요. 내 마을도 마찬가지예요.",
    detail: "새 마을은 내 도로와 이어져야 해요.",
  },
  {
    id: "city-direct", group: "진행", page: 3,
    question: "빈 교차점에 도시를 바로 지어도 돼요?",
    answer: "아니요, 있는 마을을 도시로 바꾸기만 해요.",
    detail: "바꾼 마을 말은 돌아오니 다시 지을 수 있어요.",
  },
  {
    id: "robber-land", group: "진행", page: 3,
    question: "도둑이 있는 땅의 숫자가 나오면요?",
    answer: "그 땅에서는 아무도 자원을 못 받아요. 숫자가 같은 다른 땅에서는 받아요.",
  },
  {
    id: "trade-build", group: "진행", source: "영어 룰북(5판) 6쪽",
    question: "건설한 다음에 다시 거래해도 돼요?",
    answer: "익숙해지면 거래와 건설을 원하는 순서로 섞어서 해도 돼요.",
    detail: "기본은 거래를 마친 다음 건설이에요. 섞어서 할 때는 이번 차례에 지은 마을의 항구도 바로 쓸 수 있어요.",
  },

  // ── 종료 ──
  {
    id: "my-turn-win", group: "종료", page: 3,
    question: "다른 사람 차례에 10점이 되면 바로 이겨요?",
    answer: "아니요, 내 차례가 돌아와야 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "knight", group: "특수 상황", page: 3,
    question: "기사 카드로 도둑을 옮겨도 카드를 절반 버려요?",
    answer: "아니요, 도둑을 옮기고 한 장만 뺏어요. 절반 버리기는 7이 나왔을 때만이에요.",
  },
  {
    id: "road-cut", group: "특수 상황", page: 2,
    question: "내 도로 가운데에 다른 사람이 마을을 지으면요?",
    answer: "도로가 거기서 끊겨요. 최장 교역로도 끊긴 것으로 세요.",
    detail: "남의 마을이나 도시를 지나서 도로를 이어 지을 수도 없어요.",
  },
  {
    id: "road-tie", group: "특수 상황", page: 2,
    question: "최장 교역로와 길이가 같아지면 카드를 가져와요?",
    answer: "아니요, 더 길어야 가져와요.",
    detail: "갈라진 도로는 가장 긴 한 줄만 세요. 최강 기사단도 기사를 더 많이 써야 가져와요(3쪽).",
  },
  {
    id: "short", group: "특수 상황", source: "영어 룰북(5판) 10쪽",
    question: "나눠 줄 자원 카드가 모자라면요?",
    answer: "그 자원은 아무도 못 받아요. 받을 사람이 한 명뿐이면 남은 만큼만 받아요.",
    detail: "다른 자원은 그대로 받아요.",
  },
  {
    id: "broken-tie", group: "특수 상황", source: "영어 룰북(5판) 9쪽",
    question: "최장 교역로가 끊겨서 두 사람 길이가 같아지면요?",
    answer: "원래 카드를 가진 사람이 동점이면 그대로 가져요.",
    detail: "그 사람이 더 짧아지고 다른 두 사람이 같으면 카드를 옆에 치워 둬요. 혼자 가장 길어진 사람이 나오면 그때 가져가요.",
  },
];
