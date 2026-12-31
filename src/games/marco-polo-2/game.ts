import { sheetGame, type View } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";

/** 완수한 계약서가 가장 많으면 8점, 두 번째로 많으면 4점. 둘이 하면 두 번째는 없다. */
export function contractBonus(view: View, id: string): number {
  const mine = view.of(id).n("contracts");
  const counts = [...new Set(view.units.map((unit) => view.of(unit.id).n("contracts")))].filter((n) => n > 0).sort((a, b) => b - a);
  if (!mine) return 0;
  return mine === counts[0] ? 8 : mine === counts[1] && view.count > 2 ? 4 : 0;
}

export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    { id: "board", label: "점수판", kind: "number", page: 8, hint: "게임하는 동안 받은 점수예요." },
    { id: "goals", label: "목표 카드", kind: "number", page: 8, hint: "내가 가진 조합 인장으로 받는 점수예요." },
    { id: "crests", label: "방패휘장", kind: "number", page: 8, hint: "모은 가짓수에 따라 받는 점수예요." },
    { id: "goods", label: "상품", kind: "number", unit: "개", page: 8, hint: "낙타를 뺀 상품 2개에 1점이에요.", points: (me) => Math.floor(me.n("goods") / 2) },
    { id: "coins", label: "주화", kind: "number", unit: "닢", page: 8, hint: "10닢에 1점이에요.", points: (me) => Math.floor(me.n("coins") / 10) },
    { id: "contracts", label: "완수한 계약서", kind: "number", unit: "장", page: 8, hint: "가장 많으면 8점, 두 번째로 많으면 4점이에요. 둘이 하면 두 번째는 없어요.", points: (_, view, id) => contractBonus(view, id) },
  ],
  tie: [{ text: "낙타가 많은 쪽" }],
});
