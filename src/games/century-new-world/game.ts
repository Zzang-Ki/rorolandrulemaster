import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2019년)",
  setup,
  faq,
  fields: [
    { id: "cards", label: "점수 카드", kind: "number", page: 3, hint: "모은 점수 카드를 더해요." },
    { id: "bonus", label: "보너스 타일", kind: "number", page: 3, hint: "세 장까지예요. 타일마다 받은 점수를 더해요." },
    { id: "explore", label: "탐험 타일", kind: "count", max: 8, points: 3, page: 3, hint: "3점이 그려진 타일만 세요." },
    { id: "cubes", label: "상품", kind: "count", max: 15, points: 1, page: 3, hint: "노란색이 아닌 큐브 1개에 1점이에요." },
  ],
  tie: [{ text: "마지막에 차례를 한 사람" }],
});
