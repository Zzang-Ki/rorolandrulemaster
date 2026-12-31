import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2024년)",
  setup,
  faq,
  fields: [
    { id: "cards", label: "점수 카드", kind: "number", hint: "모은 점수 카드를 더해요." },
    { id: "gold", label: "금화", kind: "count", max: 12, points: 3, hint: "1개에 3점이에요." },
    { id: "silver", label: "은화", kind: "count", max: 12, points: 1, hint: "1개에 1점이에요." },
    { id: "cubes", label: "향신료", kind: "count", max: 10, points: 1, hint: "노란색이 아닌 큐브 1개에 1점이에요." },
  ],
  tie: [{ text: "마지막에 차례를 한 사람" }],
});
