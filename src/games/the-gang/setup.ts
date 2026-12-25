import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => [
  shared("vault", 4, "금고 카드와 경보 카드를 회색 면으로 한쪽에 놓아요", { "금고 카드": "3장", "경보 카드": "3장" }),
  shared("chips", 4, `별이 ${n}개보다 많은 칩은 상자에 넣고, 남은 칩을 색깔별로 밝은 면으로 놓아요`, { "색깔마다 별": `1~${n}개`, "쓰는 칩": `${n * 4}개` }),
  shared("deck", 5, "숫자 카드를 섞고, 첫 라운드에 쓸 하얀색 칩을 가운데에 놓아요", { "카드": "52장" }),
  shared("variant", 14, "기본 규칙이면 도전 카드와 해결사 카드는 상자에 넣어요", undefined, { note: "익숙해지면 두 묶음을 따로 섞어 옆에 두고, 두 번째 작전부터 써요." }),
  personal("help", 4, "게임 개요와 조합 순위 참조표를 받아요", { "참조표": "2장" }),
  personal("hand", 5, "카드를 받아 혼자만 봐요", { "카드": "2장" }),
  first("first", 5, "차례가 없어요. 모두 함께 칩을 가져가요"),
]);
