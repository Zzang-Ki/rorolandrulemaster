import { first, personal, shared, setupOf } from "../kit/setup";

const CARDS = 80;

export const setup = setupOf((n) => {
  const base = Math.floor(CARDS / n);
  const extra = CARDS % n;
  return [
    shared("draw", 4, "카드를 섞어 펼쳐 놓고 한 장씩 뽑아 공개해요. 수가 작을수록 높은 신분이에요. 조커가 가장 낮고, 같으면 다시 뽑아요"),
    shared("seats", 5, "가장 높은 사람이 원하는 자리에 앉고, 그 왼쪽으로 신분 순서대로 앉아요", undefined, { note: "1등은 대달무티, 2등은 소달무티, 꼴찌에서 두 번째는 소농노, 꼴찌는 대농노예요. 나머지는 상인이에요." }),
    shared("deal", 5, "대농노가 카드를 모아 섞고, 대달무티부터 시계 방향으로 한 장씩 끝까지 나눠요", { "카드": `${CARDS}장` }, n > 5 ? undefined : { note: n === 5 ? "손에 든 카드가 너무 많으면 12 카드를 빼고 68장으로 해도 돼요(룰북 10쪽)." : "손에 든 카드가 너무 많으면 11과 12 카드를 빼고 57장으로 해도 돼요(룰북 10쪽)." }),
    personal("cards", 5, extra ? `대달무티부터 ${extra}명은 한 장 더 받아요` : "모두 똑같이 받아요", extra ? { [`앞의 ${extra}명`]: `${base + 1}장`, "나머지": `${base}장` } : { "카드": `${base}장` }),
    personal("tax", 5, "세금을 내요. 대농노는 가장 좋은 카드를 대달무티에게 주고, 대달무티는 아무 카드나 같은 수만큼 줘요. 소농노와 소달무티도 똑같이 해요", { "대농노와 대달무티": "2장", "소농노와 소달무티": "1장" }, { note: "조커 두 장을 모두 받은 사람은 혁명을 외칠 수 있어요. 그러면 세금이 없어요." }),
    first("first", 7, "첫 판은 대달무티가 먼저 내요"),
  ];
});
