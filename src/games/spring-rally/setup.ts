import { first, personal, shared, setupOf } from "../kit/setup";

export const setup = setupOf((n) => [
  shared("board", 2, "게임판을 화산 면이나 해변 면으로 놓아요", undefined, { note: "첫 판은 내리막이 많은 화산 면이 좋아요." }),
  shared("deck", 2, n === 5 ? "카드를 모두 섞어요" : "세 가지 색 모두 이 숫자만 골라 섞어요. 나머지 카드와 안 쓰는 차, 모터는 상자에 넣어요", { "쓰는 숫자": n === 3 ? "2~10" : n === 4 ? "2~13" : "1~15" }),
  personal("motor", 2, "색을 고르고 모터를 노란 면이 보이게 맞춰 화살표를 0에 놓아요", { "모터": "1개" }),
  personal("car", 2, "같은 색 차를 게임판 출발 칸에 놓아요", { "차": "1대" }),
  personal("hand", 3, "1라운드 카드를 받아요. 남은 카드는 다음 라운드에 써요", { "카드": "5장" }, { note: "2라운드는 7장, 3라운드는 9장이에요." }),
  first("first", 2, "가장 거칠게 운전하는 사람이 선 깃발을 받아요"),
]);
