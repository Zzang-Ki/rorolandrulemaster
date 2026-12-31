import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [
    { id: "birds", label: "새 카드", kind: "number", page: 5, hint: "내 판에 놓은 새의 점수를 더해요." },
    { id: "bonus", label: "보너스 카드", kind: "number", page: 5 },
    { id: "goals", label: "라운드 목표", kind: "number", page: 5, hint: "네 라운드 목표 점수를 더해요." },
    { id: "eggs", label: "알", kind: "number", unit: "개", page: 5, hint: "1개에 1점이에요." },
    { id: "food", label: "저장한 먹이", kind: "number", unit: "개", page: 5, hint: "새 카드 위에 둔 먹이 1개에 1점이에요." },
    { id: "tucked", label: "깔린 카드", kind: "number", unit: "장", page: 5, hint: "새 카드 밑에 깐 카드 1장에 1점이에요." },
  ],
  tie: [{ text: "남은 먹이 토큰이 많은 쪽" }],
});
