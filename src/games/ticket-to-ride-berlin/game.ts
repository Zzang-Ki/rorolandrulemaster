import { sheetGame } from "../kit";
import { faq } from "./faq";
import { setup } from "./setup";


export default sheetGame({
  rulebook: "영어 룰북(2023년)",
  setup,
  faq,
  fields: [
    { id: "routes", label: "노선", kind: "number", hint: "점수판에 있는 점수를 적어요." },
    { id: "done", label: "이룬 티켓", kind: "number", hint: "두 곳을 이은 티켓의 점수를 더해요." },
    { id: "failed", label: "못 이룬 티켓", kind: "number", points: -1, hint: "잇지 못한 티켓의 점수를 더해서 빼요." },
  ],
  tie: [{ text: "이룬 티켓이 많은 쪽" }],
});
