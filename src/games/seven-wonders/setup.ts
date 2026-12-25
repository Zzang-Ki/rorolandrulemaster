import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => [
  shared("ages", 3, n === 7 ? "시대 카드를 시대별로 나눠요. 7명은 모두 써요" : `시대 카드를 시대별로 나누고, 아래에 적힌 인원이 ${n}+보다 큰 카드는 빼요`, { "쓰는 카드": Array.from({ length: n - 2 }, (_, i) => `${i + 3}+`).join(", ") }),
  shared("guilds", 3, "3시대의 보라색 카드는 따로 섞어 이만큼만 뽑고, 보지 않고 3시대 더미에 넣어요", { "보라색 카드": `${n + 2}장` }),
  shared("decks", 3, "시대마다 따로 섞어 가운데에 뒷면으로 놓아요", { "시대마다": `${n * 7}장` }),
  shared("supply", 3, "남은 동전과 전쟁 토큰을 가운데에 모아 둬요"),
  personal("wonder", 3, "불가사의 판을 무작위로 받고 낮 면이나 밤 면을 골라요", { "불가사의 판": "1개" }, { note: "처음 몇 판은 모두 낮 면이 좋아요." }),
  personal("coins", 3, "1짜리 동전을 판 위에 올려요", { "동전": "3개" }),
  personal("hand", 4, "1시대 카드를 받아요", { "카드": "7장" }),
  first("first", 4, "선은 없어요. 모두 함께 카드를 고르고 함께 펼쳐요"),
]);
