import { first, personal, shared, setupOf } from "../kit/setup";

const ROLES: Record<number, [saboteurs: number, miners: number]> = { 3: [1, 3], 4: [1, 4], 5: [2, 4], 6: [2, 5], 7: [3, 5], 8: [3, 6], 9: [3, 7], 10: [4, 7] };

export const setup = setupOf((n, options) => {
  const goals = (page: number) => shared("goals", page, "목적지 카드 3장(금 1, 돌 2)을 섞어 뒷면으로 세로로 놓고, 출발 카드는 카드 7장 너비만큼 떨어뜨려 놓아요", { "출발에서": "7장 너비", "목적지 사이": "1장 길이" });
  if (n in ROLES && !options.includes("expansion")) {
    const [saboteurs, miners] = ROLES[n];
    const hand = n <= 5 ? 6 : n <= 7 ? 5 : 4;
    return [
      shared("version", 4, "기본판 카드만 써요. 앞면에 확장 표시가 없는 카드예요", { "길": "44장", "행동": "27장", "난쟁이": "11장" }),
      shared("roles", 4, "난쟁이 카드를 이만큼만 골라 섞어요. 나머지는 상자에 넣어요", { "방해꾼": `${saboteurs}장`, "광부": `${miners}장` }),
      goals(5),
      shared("deck", 5, "남은 길 카드와 행동 카드를 함께 섞어요. 나눠 주고 남은 것은 뒷면 더미로 놓고, 버리는 자리를 비워 둬요", { "길": "40장", "행동": "27장" }),
      shared("gold", 5, "금 카드를 섞어 뒷면 더미로 놓아요"),
      personal("role", 4, "난쟁이 카드를 한 장씩 받아 몰래 보고 뒷면으로 놓아요. 남는 한 장은 보지 않고 치워 둬요", { "난쟁이 카드": "1장" }),
      personal("hand", 5, "섞은 카드를 받아요", { "카드": `${hand}장` }),
      first("first", 6, "가장 어린 사람부터 시계 방향으로 해요"),
    ];
  }
  return [
    shared("ex-version", 10, n in ROLES ? "확장판 구성물과 기본판의 길, 행동 카드를 함께 써요" : `${n}명은 확장판으로만 할 수 있어요. 확장판 구성물과 기본판의 길, 행동 카드를 함께 써요`),
    goals(12),
    shared("ex-deck", 12, "두 판의 길 카드와 행동 카드를 모두 섞고, 맨 위 10장은 이번 라운드에 쓰지 않으니 치워 둬요", { "치워 둘 카드": "10장" }),
    shared("ex-roles", 12, "확장판 난쟁이 카드를 모두 섞어요", { "난쟁이 카드": "15장" }),
    shared("ex-gold", 12, "금 조각을 준비해요"),
    personal("ex-role", 12, "난쟁이 카드를 한 장씩 받아 몰래 보고 뒷면으로 놓아요. 남은 카드는 뒷면 더미로 치워 둬요", { "난쟁이 카드": "1장" }),
    personal("hand", 12, "섞은 카드를 받아요", { "카드": "6장" }),
    first("ex-first", 12, "가장 어린 사람부터 시계 방향으로 해요"),
  ];
});
