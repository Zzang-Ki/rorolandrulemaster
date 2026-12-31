import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    { id: "estate", label: "사유지", kind: "number", unit: "장", page: 6, hint: "1장에 1점이에요." },
    { id: "duchy", label: "공작령", kind: "number", unit: "장", points: 3, page: 6, hint: "1장에 3점이에요." },
    { id: "province", label: "속주", kind: "number", unit: "장", points: 6, page: 6, hint: "1장에 6점이에요." },
    { id: "curse", label: "저주", kind: "number", unit: "장", points: -1, page: 6, hint: "1장에 1점을 빼요." },
    { id: "gardens", label: "정원", kind: "number", unit: "장", page: 6, hint: "덱의 카드 10장마다 1점이에요. 적으면 덱 장수를 물어봐요.", points: (me) => me.n("gardens") * Math.floor(me.n("deck") / 10) },
    { id: "deck", label: "덱 장수", kind: "number", unit: "장", points: null, page: 6, hint: "정원이 있는 사람만 덱에 있는 카드를 모두 세요.", when: (view) => view.units.some((unit) => view.of(unit.id).n("gardens") > 0) },
    { id: "other", label: "그 밖의 승점", kind: "number", page: 6 },
  ],
  tie: [{ text: "차례를 적게 한 쪽" }],
});
