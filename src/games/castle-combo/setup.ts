import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf(() => [
  shared("castle", 4, "뒷면이 회색인 성 카드를 섞어 더미로 놓고 옆에 펼쳐요", { "펼치는 성 카드": "3장" }),
  shared("village", 4, "뒷면이 갈색인 마을 카드도 섞어, 성 카드 아래 줄에 똑같이 놓아요", { "펼치는 마을 카드": "3장" }),
  shared("messenger", 4, "전령 말을 마을 카드 줄 옆에 세워요"),
  shared("supply", 4, "남은 열쇠와 금화는 모두의 손이 닿는 곳에 모아 둬요"),
  personal("money", 4, "열쇠와 금화를 받아요", { "열쇠": "2개", "금화": "15" }),
  first("first", 4, "아무나 한 명을 무작위로 정해요"),
]);
