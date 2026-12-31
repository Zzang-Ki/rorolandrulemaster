import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "one-bang", group: "진행", watchOut: true, page: 7,
    question: "기관총도 한 차례에 한 번뿐인 뱅!에 들어가요?",
    answer: "아니요, 하나만 쓸 수 있는 건 \"뱅!\" 카드뿐이에요.",
    detail: "기관총(Gatling), 결투, 인디언!은 뱅!을 쓴 차례에도 쓸 수 있고 여러 장 써도 돼요. 결투 중에 버린 뱅!도 세지 않아요(8쪽).",
  },
  {
    id: "beer", group: "진행", watchOut: true, page: 6,
    question: "맞았을 때 바로 맥주를 마셔도 돼요?",
    answer: "마지막 생명을 잃는 순간에만 돼요. 그냥 맞았을 때는 안 돼요.",
    detail: "둘만 남으면 맥주는 효과가 없어요. 처음 생명보다 많아질 수도 없어요.",
  },
  {
    id: "both", group: "특수 상황", watchOut: true, page: 9,
    question: "다이너마이트와 감옥이 같이 있으면 뭐부터 해요?",
    answer: "다이너마이트를 먼저 확인해요.",
    detail: "둘 다 차례를 시작하기 전, 카드를 뽑기 전에 해요.",
  },
  {
    id: "barrel-miss", group: "특수 상황", watchOut: true, page: 9,
    question: "술통이 실패하면 빗나감!을 또 써도 돼요?",
    answer: "네, 술통을 먼저 뒤집어 보고 안 되면 빗나감!을 내도 돼요.",
  },
  {
    id: "win", group: "종료", watchOut: true, page: 4,
    question: "보안관이 죽었는데 무법자가 모두 죽어 있으면 누가 이겨요?",
    answer: "배신자 혼자 살아 있으면 배신자, 아니면 무법자가 이겨요.",
    detail: "살아 있는 무법자가 한 명도 없어도 그래요. 보안관 편은 무법자와 배신자를 모두 없애야 이겨요.",
  },

  // ── 진행 ──
  {
    id: "reward", group: "진행", page: 4,
    question: "보안관이 실수로 부관을 죽이면요?",
    answer: "보안관은 손에 든 카드와 앞에 놓은 카드를 모두 버려요.",
    detail: "무법자를 없앤 사람은 누구든 카드 3장을 받아요. 무법자가 무법자를 없애도 받아요.",
  },
  {
    id: "distance", group: "진행", page: 5,
    question: "무기를 바꾸면 거리가 가까워져요?",
    answer: "아니요, 무기는 얼마나 멀리 쏠 수 있는지만 정해요.",
    detail: "거리는 야생마와 조준경으로만 바뀌어요. 탈락한 사람은 빼고 세니까 누가 빠지면 가까워져요(4쪽).",
  },
  {
    id: "panic", group: "진행", page: 7,
    question: "강탈!(Panic!)은 무기 사거리만큼 닿아요?",
    answer: "아니요, 무기와 상관없이 거리 1인 사람에게만 써요.",
    detail: "야생마와 조준경은 이 거리에 영향을 줘요. 캣 벌로(Cat Balou)는 거리와 상관없이 써요.",
  },
  {
    id: "steal-what", group: "진행", page: 6,
    question: "카드를 뺏거나 버리게 할 때 원하는 카드를 골라요?",
    answer: "앞에 놓인 카드는 고르고, 손에 든 카드는 무작위로 해요.",
    detail: "앞에 놓인 무기도 뺏을 수 있어요. 처음부터 있는 콜트 45는 잃지 않아요(5쪽).",
  },
  {
    id: "same-card", group: "진행", page: 3,
    question: "같은 카드를 앞에 두 장 놓을 수 있어요?",
    answer: "아니요, 이름이 같은 카드는 한 장만 놓아요.",
    detail: "무기도 하나만이라 새 무기를 놓으면 있던 무기를 버려요.",
  },
  {
    id: "hand-limit", group: "진행", page: 3,
    question: "손에 카드를 몇 장까지 들어요?",
    answer: "내 차례가 끝날 때 남은 생명 수까지예요.",
    detail: "처음 생명이 아니라 지금 생명이에요. 다른 사람 차례에는 넘어도 괜찮아요.",
  },

  // ── 특수 상황 ──
  {
    id: "indian-duel", group: "특수 상황", page: 8,
    question: "인디언!이나 결투를 빗나감!이나 술통으로 막을 수 있어요?",
    answer: "아니요, 뱅! 카드를 버려야만 해요.",
    detail: "기관총은 뱅!을 쏘는 거라 빗나감!으로 막을 수 있어요(11쪽).",
  },
  {
    id: "duel", group: "특수 상황", page: 8,
    question: "결투는 누가 먼저 뱅!을 내요?",
    answer: "도전받은 사람부터 번갈아 뱅!을 버려요.",
    detail: "먼저 못 버린 사람이 생명 하나를 잃어요. 거리는 상관없어요.",
  },
  {
    id: "saloon", group: "특수 상황", page: 6,
    question: "죽을 때 맥주 대신 주점을 써도 돼요?",
    answer: "아니요, 주점은 맥주가 아니라서 내 차례에만 써요.",
  },
  {
    id: "dynamite-dead", group: "특수 상황", page: 9,
    question: "다이너마이트로 무법자가 죽으면 카드 3장은 누가 받아요?",
    answer: "아무도 못 받아요. 다이너마이트는 누가 준 피해로 치지 않아요.",
    detail: "피해가 3이라 생명이 2개면 맥주 2장을 써야 1개로 살아남아요(6쪽).",
  },
  {
    id: "jail", group: "특수 상황", page: 9,
    question: "감옥에 있으면 총에 안 맞아요?",
    answer: "아니요, 맞을 수 있어요. 대신 빗나감!과 맥주는 쓸 수 있어요.",
    detail: "하트가 나오면 바로 나와 차례를 하고, 아니면 차례를 쉬어요. 어느 쪽이든 감옥은 버려요. 보안관은 가둘 수 없어요.",
  },
  {
    id: "flip-card", group: "특수 상황", page: 9,
    question: "술통 때문에 뒤집은 카드는 손으로 가져와요?",
    answer: "아니요, 무늬와 숫자만 보고 버려요.",
  },
  {
    id: "store", group: "특수 상황", page: 7,
    question: "잡화점은 누가 먼저 골라요?",
    answer: "카드를 낸 사람부터 시계 방향으로 한 장씩 골라요.",
  },
  {
    id: "slab", group: "특수 상황", page: 11,
    question: "슬랩 더 킬러의 뱅!은 술통으로 막을 수 있어요?",
    answer: "술통이 성공해도 빗나감! 한 장으로만 쳐요. 하나가 더 필요해요.",
  },
  {
    id: "jourdonnais", group: "특수 상황", page: 10,
    question: "주르도네가 진짜 술통도 놓으면요?",
    answer: "두 번 뒤집어 볼 수 있어요. 그래도 안 되면 빗나감!을 내요.",
  },
  {
    id: "calamity", group: "특수 상황", page: 10,
    question: "캘러미티 자넷이 빗나감!을 뱅!으로 쓰면 뱅!을 또 쓸 수 있어요?",
    answer: "아니요, 뱅!을 쓴 것으로 쳐요. 볼캐닉이 있으면 더 쓸 수 있어요.",
  },
  {
    id: "gringo", group: "특수 상황", page: 10,
    question: "엘 그링고는 다이너마이트에 맞아도 카드를 가져와요?",
    answer: "아니요, 다른 사람이 낸 카드로 생명을 잃었을 때만이에요.",
    detail: "잃은 생명 하나에 한 장씩 가져와요.",
  },
];
