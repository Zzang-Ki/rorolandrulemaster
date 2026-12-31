import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북(에센셜 에디션)",
  setup,
  faq,
  fields: [{ id: "points", label: "승점", kind: "number", minus: true, page: 17, hint: "승점 트랙에 있는 점수를 적어요." }],
  tie: [{ text: "리라가 많은 쪽" }, { text: "저장고 와인의 값이 큰 쪽" }, { text: "크러쉬 패드 포도의 값이 큰 쪽" }],
});
