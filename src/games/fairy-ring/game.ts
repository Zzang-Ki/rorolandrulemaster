import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북(2024년)",
  setup,
  faq,
  fields: [{ id: "dial", label: "점수 다이얼", kind: "number", page: 8, hint: "20마나를 낼 때마다, 목표를 이룰 때마다 1점씩 돌린 다이얼의 수예요." }],
  tie: [{ text: "앞에 남은 마나가 많은 쪽" }],
});
