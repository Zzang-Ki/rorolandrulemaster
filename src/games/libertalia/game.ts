import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "한국어 룰북",
  setup,
  faq,
  fields: [1, 2, 3].map((n) => ({ id: `v${n}`, label: `${n}번째 항해`, kind: "number" as const, page: 6, hint: "이번 항해가 끝났을 때 가진 더블룬을 적어요." })),
  tie: [{ text: "명성이 높은 쪽" }],
});
