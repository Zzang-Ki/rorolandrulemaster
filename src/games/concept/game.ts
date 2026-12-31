import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  layout: "rows",
  short: true,
  fields: [
    { id: "two", label: "2점", kind: "count", max: 12, points: 2, page: 2 },
    { id: "one", label: "1점", kind: "count", max: 24, points: 1, page: 2 },
  ],
  check: (view) => {
    const used = view.units.reduce((sum, unit) => sum + view.of(unit.id).n("two"), 0);
    return used > 12 ? { text: `2점 토큰은 12개예요. 지금 ${used}개예요`, stop: true } : { text: used === 12 ? "2점 토큰을 다 썼어요. 게임이 끝나요" : `2점 토큰이 ${12 - used}개 남았어요` };
  },
});
