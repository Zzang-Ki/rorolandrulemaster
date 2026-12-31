import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


const PENS: Record<string, number> = { small: 2, large: 4, ore: 3, ruby: 4 };

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    { id: "animals", label: "가축과 개", kind: "number", unit: "마리", page: 23, hint: "1마리에 1점이에요." },
    { id: "missing", label: "없는 가축", kind: "count", max: 4, points: -2, page: 23, hint: "양, 당나귀, 멧돼지, 소 가운데 한 마리도 없는 종류마다 2점을 빼요." },
    { id: "grain", label: "곡식", kind: "number", unit: "개", page: 23, hint: "창고와 밭의 곡식 2개에 1점, 남는 1개도 1점이에요.", points: (me) => Math.ceil(me.n("grain") / 2) },
    { id: "vegetables", label: "채소", kind: "number", unit: "개", page: 23, hint: "창고와 밭의 채소 1개에 1점이에요." },
    { id: "rubies", label: "루비", kind: "number", unit: "개", page: 23 },
    { id: "family", label: "가족 말", kind: "count", max: 6, page: 23 },
    { id: "empty", label: "빈칸", kind: "number", unit: "칸", points: -1, page: 23, hint: "타일도 외양간도 없는 칸마다 1점을 빼요." },
    {
      id: "pens", label: "우리와 광산", kind: "parts", page: 23, hint: "작은 우리 2점, 큰 우리 4점, 광석 광산 3점, 루비 광산 4점이에요.",
      parts: [{ id: "small", label: "작은 우리" }, { id: "large", label: "큰 우리" }, { id: "ore", label: "광석 광산" }, { id: "ruby", label: "루비 광산" }],
      points: (me) => Object.entries(PENS).reduce((sum, [key, each]) => sum + me.part("pens", key) * each, 0),
    },
    { id: "furnishings", label: "설비", kind: "number", page: 23, hint: "설비 타일에 적힌 점수를 더해요." },
    { id: "extra", label: "추가 점수", kind: "number", page: 23, hint: "연구소, 방, 창고가 주는 점수예요. 기록의 방은 빈칸이나 없는 가축의 감점을 덜 적는 것으로 해요." },
    { id: "gold", label: "금화", kind: "number", page: 23 },
    { id: "begging", label: "구걸 토큰", kind: "number", unit: "개", points: -3, page: 23, hint: "1개에 3점을 빼요." },
  ],
});
