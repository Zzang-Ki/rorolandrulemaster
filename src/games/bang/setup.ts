import { first, personal, shared, setupOf } from "../kit/setup";

const ROLES: Record<number, [outlaws: number, deputies: number]> = { 4: [2, 0], 5: [2, 1], 6: [3, 1], 7: [3, 2] };

export const setup = setupOf((n) => {
  const [outlaws, deputies] = ROLES[n];
  return [
    shared("roles", 2, "역할 카드를 이만큼만 골라 섞어요", { "보안관": "1장", "무법자": `${outlaws}장`, "배신자": "1장", ...(deputies && { "부관": `${deputies}장` }) }),
    shared("rest", 2, "남은 역할, 인물, 개인 판은 상자에 넣어요"),
    shared("deck", 2, "카드를 나눠 준 다음 남은 것은 가운데에 뒤집어 놓고, 버리는 자리를 비워 둬요", undefined, { note: "처음 몇 판은 책 그림이 있는 카드를 빼고 간단하게 해도 돼요." }),
    personal("role", 2, "개인 판과 역할 카드를 뒷면으로 받아요. 보안관만 역할을 공개해요", { "개인 판": "1개", "역할": "1장" }),
    personal("character", 2, "인물 카드를 앞면으로 받고 이름과 능력을 읽어 줘요", { "인물": "1장" }),
    personal("bullets", 2, "인물 카드에 그려진 만큼 총알을 받아요. 보안관은 하나 더 받아요", { "총알": "그려진 수", "보안관": "+1" }),
    personal("hand", 2, "가진 총알 수만큼 카드를 받아요"),
    first("first", 3, "보안관부터 시계 방향으로 해요"),
  ];
});
