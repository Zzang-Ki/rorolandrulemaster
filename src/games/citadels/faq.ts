import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "dead-hide", group: "진행", watchOut: true, page: 10,
    question: "암살당한 사람은 자기라고 말해야 해요?",
    answer: "아니요, 조용히 넘기고 라운드가 끝날 때까지 정체를 숨겨요.",
  },
  {
    id: "king-dead", group: "특수 상황", watchOut: true, page: 12,
    question: "왕이 암살당하면 왕관은 어떻게 돼요?",
    answer: "차례는 쉬지만, 라운드가 끝날 때 왕을 공개하고 왕관을 가져가요.",
    detail: "대공도 같아요. 황제는 왕관을 다른 사람에게 주기만 하고 금화나 카드는 못 가져와요.",
  },
  {
    id: "steal-when", group: "진행", watchOut: true, page: 11,
    question: "도둑은 언제 금화를 가져가요?",
    answer: "목표 캐릭터가 불리는 순간, 그 사람이 뭔가 하기 전에 전부 가져가요.",
    detail: "1번 캐릭터, 그리고 암살당했거나 마법에 걸린 캐릭터에게서는 못 훔쳐요.",
  },
  {
    id: "full-city", group: "특수 상황", watchOut: true, page: 14,
    question: "장군이 완성된 도시의 건물도 부술 수 있어요?",
    answer: "아니요, 건물 7채가 모인 도시는 못 부숴요. 두세 명이면 8채예요.",
    detail: "내 도시의 건물은 부술 수 있어요. 비용은 건설비용보다 1닢 적어요.",
  },
  {
    id: "end-round", group: "종료", watchOut: true, page: 6,
    question: "누가 7채를 지으면 바로 끝나요?",
    answer: "아니요, 그 라운드가 끝날 때까지 하고 끝나요.",
    detail: "7채를 넘게 지어도 돼요. 두세 명이면 8채가 기준이에요(7쪽).",
  },

  // ── 세팅 ──
  {
    id: "seven", group: "세팅", page: 3,
    question: "일곱 명이면 마지막 사람은 고를 카드가 없지 않아요?",
    answer: "처음에 뒷면으로 버린 카드까지 함께 보고 한 장을 골라요.",
    detail: "여덟 명이면 여덟 번째 사람이 그렇게 해요(8쪽).",
  },

  // ── 진행 ──
  {
    id: "ability-when", group: "진행", page: 4,
    question: "캐릭터 능력은 언제 써요?",
    answer: "때가 정해져 있지 않으면 내 차례 아무 때나 한 번 써요. 안 써도 돼요.",
    detail: "그래서 주교나 장군은 건물을 지은 다음에 능력을 써서 방금 지은 건물까지 셀 수 있어요. \"반드시\"라고 적힌 능력만 꼭 써요.",
  },
  {
    id: "same-building", group: "진행", page: 4,
    question: "같은 건물을 두 채 지어도 돼요?",
    answer: "아니요, 이름이 같은 건물은 못 지어요.",
    detail: "마법사나 채석장처럼 허락하는 카드가 있으면 돼요(11, 15쪽).",
  },
  {
    id: "gather", group: "진행", page: 4,
    question: "금화와 카드를 하나씩 가져와도 돼요?",
    answer: "아니요, 금화 2닢이나 카드 2장 가운데 하나만 골라요.",
    detail: "카드를 고르면 2장을 보고 1장만 가져요. 이 행동은 꼭 해야 해요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 6,
    question: "마지막에 같은 점수면 누가 이겨요?",
    answer: "마지막 라운드에 고른 캐릭터의 번호가 큰 사람이 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "architect", group: "특수 상황", page: 13,
    question: "건축가의 카드 두 장은 자원 수집 대신 받는 거예요?",
    answer: "아니요, 자원은 따로 수집하고 두 장을 더 받아요.",
    detail: "상인의 금화 1닢도 따로 받아요.",
  },
  {
    id: "bishop", group: "특수 상황", page: 13,
    question: "주교가 암살당해도 건물이 보호돼요?",
    answer: "아니요, 그러면 장군이 부술 수 있어요.",
    detail: "마녀가 주교에게 마법을 걸면 보호하는 능력은 마녀에게 옮겨 가요.",
  },
  {
    id: "magician", group: "특수 상황", page: 11,
    question: "마술사는 손에 카드가 없어도 바꿀 수 있어요?",
    answer: "네, 상대의 카드를 전부 가져오기만 하면 돼요.",
    detail: "또는 내 카드를 원하는 만큼 버리고 그만큼 새로 뽑아요. 둘 가운데 하나만 해요.",
  },
  {
    id: "witch", group: "특수 상황", page: 10,
    question: "마녀가 마법을 건 캐릭터가 이번 라운드에 없으면요?",
    answer: "마녀는 자원만 수집한 채로 차례가 끝나요.",
    detail: "있으면 그 사람은 자원만 수집하고, 마녀가 그 캐릭터의 능력으로 남은 차례를 해요. 금화와 카드, 도시는 마녀의 것을 써요.",
  },
  {
    id: "magistrate", group: "특수 상황", page: 10,
    question: "치안판사에게 건물을 뺏기면 낸 돈도 잃어요?",
    answer: "아니요, 건설비용은 돌려받아요. 건설 기회는 한 번 쓴 것으로 쳐요.",
    detail: "치안판사는 그 건물을 공짜로 자기 도시에 놓아요.",
  },
  {
    id: "two-char", group: "특수 상황", page: 7,
    question: "두세 명이라 캐릭터가 둘이면 능력을 섞어 써도 돼요?",
    answer: "아니요, 그 캐릭터의 차례에만 써요. 도시와 금화는 하나를 함께 써요.",
  },
];
