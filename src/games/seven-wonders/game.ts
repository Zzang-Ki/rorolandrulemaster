import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


/** 기호마다 개수의 제곱, 세 기호를 한 벌 모을 때마다 7점 */
export const science = (counts: number[]) => counts.reduce((sum, n) => sum + n * n, 0) + 7 * Math.min(...counts);

export default sheetGame({
  rulebook: "영어 룰북(2020년 2판)",
  setup,
  faq,
  fields: [
    { id: "military", label: "군사", kind: "number", minus: true, page: 8, hint: "승리 표식에서 패배 표식을 빼요." },
    { id: "coins", label: "돈", kind: "number", page: 8, hint: "남은 돈 3마다 1점이에요.", points: (me) => Math.floor(me.n("coins") / 3) },
    { id: "wonder", label: "불가사의", kind: "number", page: 8, hint: "완성한 단계의 점수를 더해요." },
    { id: "blue", label: "파란 카드", kind: "number", page: 8 },
    { id: "yellow", label: "노란 카드", kind: "number", page: 8 },
    {
      id: "green", label: "초록 카드", kind: "parts", page: 8, hint: "기호 개수만 적으면 점수는 저절로 나와요.",
      parts: [{ id: "a", label: "컴퍼스", max: 9 }, { id: "b", label: "톱니바퀴", max: 9 }, { id: "c", label: "석판", max: 9 }],
      points: (me) => science(["a", "b", "c"].map((key) => me.part("green", key))),
    },
    { id: "purple", label: "보라 카드", kind: "number", page: 8, hint: "길드 카드 점수예요." },
  ],
  tie: [{ text: "돈이 많은 쪽", by: (me) => me.n("coins") }],
});
