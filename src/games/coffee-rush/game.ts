import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2023년)",
  setup,
  faq,
  fields: [
    { id: "orders", label: "완료한 주문", kind: "number", unit: "장", page: 6, hint: "1장에 1점이에요." },
    { id: "upgrades", label: "업그레이드", kind: "count", max: 4, points: 2, page: 6, hint: "켜 둔 업그레이드 하나에 2점이에요." },
    { id: "penalties", label: "벌점 카드", kind: "number", unit: "장", points: -1, page: 6, hint: "1장에 1점을 빼요." },
  ],
  tie: [{ text: "완료한 주문이 많은 쪽", by: (me) => me.n("orders") }, { text: "남은 러시 토큰이 많은 쪽" }],
});
