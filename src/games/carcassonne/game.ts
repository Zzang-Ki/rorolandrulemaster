import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2023년 3판)",
  setup,
  faq,
  options: [{ id: "fields", name: "들판 점수 (농부)", kind: "variant" }],
  fields: [
    { id: "board", label: "점수판", kind: "number", page: 6, hint: "한 바퀴를 돌 때마다 50점을 더해서 적어요." },
    { id: "roads", label: "미완성 길", kind: "number", page: 6, hint: "타일 1장에 1점이에요." },
    { id: "cities", label: "미완성 도시", kind: "number", page: 6, hint: "타일 1장에 1점, 방패 1개에 1점이에요." },
    { id: "monasteries", label: "수도원", kind: "number", page: 6, hint: "수도원 1점에 둘러싼 타일 1장마다 1점이에요." },
    { id: "fields", label: "들판", kind: "number", points: 3, page: 6, hint: "들판에 맞닿은 완성된 도시 수를 적어요. 하나에 3점이에요.", when: (view) => view.has("fields") },
  ],
});
