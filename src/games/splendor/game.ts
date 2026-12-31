import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2024년)",
  setup,
  faq,
  fields: [
    { id: "cards", label: "개발 카드", kind: "number", hint: "카드에 적힌 점수를 더해요. 3 + 4처럼 이어서 적어도 돼요." },
    { id: "nobles", label: "귀족 타일", kind: "count", max: 5, points: 3, hint: "1장에 3점이에요." },
  ],
  tie: [{ text: "개발 카드를 적게 산 쪽" }],
});
