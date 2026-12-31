import type { FaqItem } from "../types";

export const faq: FaqItem[] = [
  // ── 에러플 주의 ──
  {
    id: "key-once", group: "진행", watchOut: true, page: 6,
    question: "열쇠는 한 차례에 몇 개까지 써요?",
    answer: "하나만 써요. 카드를 사기 전에만 쓸 수 있어요.",
    detail: "전령을 다른 줄로 옮기거나, 전령이 있는 줄의 카드 세 장을 새로 바꿔요. 둘 중 하나예요.",
  },
  {
    id: "own-discount", group: "진행", watchOut: true, page: 7,
    question: "방금 산 카드의 할인을 그 카드에 바로 써요?",
    answer: "아니요, 다음에 사는 카드부터 할인돼요.",
    detail: "할인은 모두 더하지만 값은 0보다 작아지지 않아요.",
  },
  {
    id: "self-count", group: "진행", watchOut: true, page: 9,
    question: "카드 능력을 쓸 때 그 카드 자신도 세요?",
    answer: "네, 놓은 다음에 능력을 쓰니까 자기 자신도 세요.",
    detail: "할인 능력만 빼고 그래요.",
  },
  {
    id: "face-down", group: "진행", watchOut: true, page: 7,
    question: "금화가 모자라면 어떻게 해요?",
    answer: "카드를 공짜로 가져와 뒷면으로 놓고, 금화 6과 열쇠 2개를 받아요.",
    detail: "돈이 있어도 할 수 있어요. 뒷면 카드는 능력도 방패도 없고 0점이에요. 전령도 움직이지 않아요(9쪽).",
  },

  // ── 진행 ──
  {
    id: "place", group: "진행", page: 8,
    question: "첫 카드가 한가운데 카드가 되는 거예요?",
    answer: "아니요, 자리는 나중에 정해져요. 다 놓았을 때 3×3이면 돼요.",
    detail: "새 카드는 이미 놓은 카드와 변으로 붙어야 하고, 한 줄에 네 장이 될 수는 없어요.",
  },
  {
    id: "messenger", group: "진행", page: 9,
    question: "전령은 언제 움직여요?",
    answer: "산 카드에 전령 그림이 있으면 능력을 쓴 다음에 그 줄로 옮겨요.",
    detail: "그림이 없으면 그 자리에 있어요. 카드는 언제나 전령이 있는 줄에서만 가져와요(7쪽).",
  },
  {
    id: "neighbor", group: "진행", page: 9,
    question: "이웃을 세는 능력은 양쪽을 다 세요?",
    answer: "아니요, 왼쪽이나 오른쪽 가운데 한 명을 골라요.",
    detail: "\"상대\"라고 하면 다른 사람 모두예요.",
  },

  // ── 점수 ──
  {
    id: "purse", group: "점수", page: 10,
    question: "남은 금화는 점수가 돼요?",
    answer: "지갑 그림이 있는 카드에 올린 금화만 점수가 돼요.",
    detail: "카드마다 적힌 수까지만 올려요. 남는 금화는 0점이지만 동점일 때 써요. 열쇠는 1개에 1점이에요.",
  },

  // ── 종료 ──
  {
    id: "tie", group: "종료", page: 10,
    question: "점수가 같으면 누가 이겨요?",
    answer: "남은 금화가 많은 사람이 이겨요.",
    detail: "그것도 같으면 함께 이겨요.",
  },

  // ── 특수 상황 ──
  {
    id: "deck-out", group: "특수 상황", page: 9,
    question: "카드가 모자라 세 장을 못 채우면요?",
    answer: "버린 카드를 섞어 채우고, 그래도 안 되면 그 줄을 게임에서 빼요.",
    detail: "전령은 남은 줄에 머물러요. 열쇠로 남은 줄의 카드를 바꾸는 건 계속 할 수 있어요.",
  },
];
